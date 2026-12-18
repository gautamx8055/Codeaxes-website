import type { APIRoute } from 'astro';
import { bookingConfig, bookingReady } from '../../../lib/booking/config';
import {
  availability,
  createBooking,
  changeBooking,
  managedBooking,
  publicBooking,
  rateLimit,
  secureEqual,
} from '../../../lib/booking/service';
import { flushNotifications, deliveryEvent } from '../../../lib/booking/mail';
import { jsonResponse, readJsonObject, RequestInputError } from '../../../lib/request-input';
export const prerender = false;
const handle: APIRoute = async ({ request, params }) => {
  try {
    const c = bookingConfig(),
      action = params.action;
    if (!['availability', 'create', 'manage', 'change', 'worker', 'webhook'].includes(action || ''))
      return jsonResponse({ error: 'Not found.' }, 404);
    if (!bookingReady(c))
      return action === 'availability'
        ? jsonResponse({ enabled: false })
        : jsonResponse(
            { error: 'Online scheduling is not available. Please use the project enquiry form.' },
            503,
          );
    if (action === 'worker' || action === 'webhook') {
      if (request.method !== 'POST') return jsonResponse({ error: 'Use POST.' }, 405);
      const secret = action === 'worker' ? c.workerSecret : c.webhookSecret;
      if (secret.length < 32 || !secureEqual(request.headers.get('authorization') || '', `Bearer ${secret}`))
        return jsonResponse({ error: 'Unauthorized.' }, 401);
      if (action === 'worker') return jsonResponse(await flushNotifications(c));
      await deliveryEvent(await readJsonObject(request), c);
      return jsonResponse({ received: true });
    }
    if (action === 'availability') {
      if (request.method !== 'GET') return jsonResponse({ error: 'Use GET.' }, 405);
      await rateLimit(c, request, 'availability');
      return jsonResponse({
        enabled: true,
        duration: c.duration,
        hostTimeZone: c.timeZone,
        slots: await availability(c),
      });
    }
    if (request.method !== 'POST') return jsonResponse({ error: 'Use POST.' }, 405);
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin)
      return jsonResponse({ error: 'Invalid request origin.' }, 403);
    await rateLimit(c, request, 'booking');
    const body = await readJsonObject(request);
    const row =
      action === 'create'
        ? await createBooking(body, c)
        : action === 'change'
          ? await changeBooking(body, c)
          : await managedBooking(body.token, c);
    // Booking is committed before delivery. A failed send remains queued for the worker.
    if (action === 'create' || action === 'change') {
      try {
        await flushNotifications(c, 1);
      } catch {
        console.error('Booking notification remains queued');
      }
    }
    return jsonResponse(
      { booking: publicBooking(row, c), notification: 'queued' },
      action === 'create' ? 201 : 200,
    );
  } catch (e) {
    if (e instanceof RequestInputError) return jsonResponse({ error: e.message }, e.status);
    console.error('Booking operation failed');
    return jsonResponse(
      {
        error:
          'Scheduling is temporarily unavailable. Your details are still on this page; try again or send an enquiry.',
      },
      503,
    );
  }
};
export const GET = handle;
export const POST = handle;

import { site } from '../../data/site';
import { services } from '../../data/services';
import { industries } from '../../data/industries';
import type { BookingConfig } from './config';
import { bookingDb, type BookingRow, type NotificationRow } from './store';
import { tokenFor } from './service';
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const stamp = (d: Date) =>
  d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');
const icsEscape = (s: string) =>
  s
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/[,;]/g, (c) => `\\${c}`)
    .replace(/\r/g, '');
export function message(b: BookingRow, j: NotificationRow, c: BookingConfig) {
  const action = {
    confirmation: 'confirmed',
    rescheduled: 'rescheduled',
    cancelled: 'cancelled',
    reminder: 'reminder',
  }[j.kind];
  const label = `Codeaxes consultation ${action}`;
  const when = new Intl.DateTimeFormat('en-GB', {
      timeZone: b.visitor_timezone,
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(b.start_at),
    host = new Intl.DateTimeFormat('en-GB', {
      timeZone: c.timeZone,
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(b.start_at);
  const manage = `${c.baseUrl}/booking/manage#token=${encodeURIComponent(tokenFor(b.id, c))}`;
  const lines = [
    label,
    `Reference: ${b.id}`,
    `Time: ${when} (${b.visitor_timezone})`,
    `Host time: ${host} (${c.timeZone})`,
    `Duration: ${(b.end_at.getTime() - b.start_at.getTime()) / 60000} minutes`,
    `Service: ${services.find((s) => s.slug === b.service)?.name || 'To discuss'}`,
    `Industry: ${industries.find((s) => s.slug === b.industry)?.name || 'To discuss'}`,
    `Location: ${c.meetingUrl || c.meetingLabel}`,
    `Manage booking: ${manage}`,
    `Contact: ${site.email}`,
  ];
  if (j.recipient_type === 'internal')
    lines.push(
      `Name: ${b.name}`,
      `Email: ${b.email}`,
      `Company: ${b.company}`,
      `Requirement: ${b.details}`,
      `Source: ${b.source_path}`,
    );
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Codeaxes//Consultations//EN',
    `METHOD:${b.status === 'cancelled' ? 'CANCEL' : 'REQUEST'}`,
    'BEGIN:VEVENT',
    `UID:${b.id}@codeaxes.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(b.start_at)}`,
    `DTEND:${stamp(b.end_at)}`,
    `SEQUENCE:${b.version}`,
    `STATUS:${b.status === 'cancelled' ? 'CANCELLED' : 'CONFIRMED'}`,
    `SUMMARY:${icsEscape('Codeaxes consultation')}`,
    `LOCATION:${icsEscape(c.meetingUrl || c.meetingLabel)}`,
    `DESCRIPTION:${icsEscape(`Reference: ${b.id}\nManage: ${manage}`)}`,
    `ORGANIZER;CN=Codeaxes:mailto:${c.senderEmail}`,
    `ATTENDEE:mailto:${b.email}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return {
    sender: { name: c.senderName, email: c.senderEmail },
    to: [{ email: j.to_address }],
    replyTo: { email: site.email, name: site.name },
    subject: label,
    htmlContent: `<html><body><h1>${escape(label)}</h1>${lines
      .slice(1)
      .map((line) => `<p>${escape(line)}</p>`)
      .join('')}<p><a href="${escape(manage)}">Manage your consultation</a></p></body></html>`,
    attachment: [{ name: 'consultation.ics', content: Buffer.from(calendar).toString('base64') }],
    headers: { idempotencyKey: j.id },
  };
}
export async function sendBrevo(payload: ReturnType<typeof message>, c: BookingConfig) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': c.brevoKey, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Brevo HTTP ${response.status}`);
  const body = await response.json();
  if (typeof body.messageId !== 'string') throw new Error('Brevo response missing message ID');
  return body.messageId;
}
/** Row locks serialize sending with cancellation/rescheduling. Provider idempotency keys reduce crash retries. */
export async function flushNotifications(c: BookingConfig, limit = 6, send = sendBrevo) {
  const db = bookingDb(c);
  let sent = 0,
    failed = 0;
  const deadline = Date.now() + 8000;
  for (let n = 0; n < limit && Date.now() + 5200 < deadline; n++) {
    const result = await db.begin(async (tx) => {
      const [job] = await tx<
        NotificationRow[]
      >`select * from cwx_booking_notifications where status='pending' and next_at<=now() order by next_at,(recipient_type='visitor') desc for update skip locked limit 1`;
      if (!job) return 'empty';
      const [booking] = await tx<
        BookingRow[]
      >`select * from cwx_bookings where id=${job.booking_id} for update skip locked`;
      if (!booking) return 'busy';
      if (
        booking.version !== job.booking_version ||
        (job.kind === 'reminder' &&
          (booking.status !== 'confirmed' || booking.start_at.getTime() <= Date.now()))
      ) {
        await tx`update cwx_booking_notifications set status='cancelled',updated_at=now() where id=${job.id}`;
        return 'skipped';
      }
      try {
        const id = await send(message(booking, job, c), c);
        await tx`update cwx_booking_notifications set status='sent',message_id=${id},attempts=attempts+1,last_error=null,updated_at=now() where id=${job.id}`;
        return 'sent';
      } catch {
        const attempts = job.attempts + 1;
        await tx`update cwx_booking_notifications set status=${attempts >= 8 ? 'failed' : 'pending'},attempts=${attempts},next_at=${new Date(Date.now() + Math.min(3600, 30 * 2 ** attempts) * 1000)},last_error='Provider request failed; check Brevo account and worker logs.',updated_at=now() where id=${job.id}`;
        return 'failed';
      }
    });
    if (result === 'empty' || result === 'busy') break;
    if (result === 'sent') sent++;
    if (result === 'failed') failed++;
  }
  await reconcileDelivery(c);
  await db`delete from cwx_booking_rate_limits where window_start<now()-interval '1 day'`;
  return { sent, failed };
}
export async function deliveryEvent(body: Record<string, unknown>, c: BookingConfig) {
  const id = body['message-id'],
    event = body.event;
  if (typeof id !== 'string' || id.length > 500 || typeof event !== 'string') return;
  const status =
    event === 'delivered'
      ? 'delivered'
      : ['hard_bounce', 'hardBounce', 'soft_bounce', 'softBounce', 'blocked', 'invalid', 'error'].includes(
            event,
          )
        ? 'bounced'
        : null;
  if (!status) return;
  const db = bookingDb(c);
  await db`insert into cwx_booking_delivery_events(message_id,status) values(${id},${status}) on conflict do nothing`;
  await reconcileDelivery(c);
}
export async function reconcileDelivery(c: BookingConfig) {
  const db = bookingDb(c);
  await db`update cwx_booking_notifications set status=case when exists(select 1 from cwx_booking_delivery_events e where e.message_id=cwx_booking_notifications.message_id and e.status='delivered') then 'delivered' else 'bounced' end,updated_at=now() where status in ('sent','bounced') and exists(select 1 from cwx_booking_delivery_events e where e.message_id=cwx_booking_notifications.message_id)`;
}

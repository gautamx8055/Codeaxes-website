import assert from 'node:assert/strict';
import { createServer } from 'vite';
import postgres from 'postgres';
import { readFile } from 'node:fs/promises';
const url = process.env.BOOKING_TEST_DATABASE_URL;
if (
  !url ||
  !['localhost', '127.0.0.1'].includes(new URL(url).hostname) ||
  !new URL(url).pathname.endsWith('/codeaxes_booking_test')
)
  throw new Error('Use an isolated local codeaxes_booking_test database via BOOKING_TEST_DATABASE_URL.');
const sql = postgres(url, { max: 1, onnotice: () => {} });
const v = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  await sql.unsafe(
    await readFile(new URL('../data/migrations/001-consultation-booking.sql', import.meta.url), 'utf8'),
  );
  await sql`truncate cwx_booking_delivery_events,cwx_booking_notifications,cwx_bookings,cwx_booking_rate_limits`;
  const { bookingConfig } = await v.ssrLoadModule('/src/lib/booking/config.ts');
  const store = await v.ssrLoadModule('/src/lib/booking/store.ts');
  const s = await v.ssrLoadModule('/src/lib/booking/service.ts');
  const mail = await v.ssrLoadModule('/src/lib/booking/mail.ts');
  const t = await v.ssrLoadModule('/src/lib/booking/time.ts');
  const c = {
    ...bookingConfig(),
    enabled: true,
    databaseUrl: url,
    tokenSecret: 'test-token-secret-only-not-for-production',
    workerSecret: 'test-worker-secret-only-not-for-production',
    brevoKey: 'mock',
    senderEmail: 'sender@example.com',
    recipients: ['internal@example.com'],
    noticeHours: 0,
    horizonDays: 30,
    reminders: true,
  };
  assert.equal(t.zonedInstants('2027-03-14', 150, 'America/New_York').length, 0, 'Skipped DST time');
  assert.equal(t.zonedInstants('2027-11-07', 90, 'America/New_York').length, 2, 'Repeated DST time');
  assert.equal(
    new Date(t.zonedInstants('2026-12-21', 540, 'Asia/Kolkata')[0]).toISOString(),
    '2026-12-21T03:30:00.000Z',
  );
  const slots = t.candidateSlots(c).filter((x) => Date.parse(x.start) > Date.now() + 86400000),
    slot = slots[0];
  assert.ok(slot);
  const input = (key, start = slot.start) => ({
    name: 'QA <Visitor>',
    email: 'qa@example.com',
    company: 'QA Company',
    service: 'cloud-engineering',
    industry: 'not-sure',
    details: 'A test consultation for cloud migration planning.',
    consent: true,
    website: '',
    start,
    timeZone: 'America/New_York',
    requestKey: key,
    source: '/services/cloud-engineering',
  });
  const concurrent = await Promise.allSettled([
    s.createBooking(input('first-booking-request'), c),
    s.createBooking(input('second-booking-request'), c),
  ]);
  assert.equal(
    concurrent.filter((x) => x.status === 'fulfilled').length,
    1,
    'Only one concurrent reservation',
  );
  const winner = concurrent.find((x) => x.status === 'fulfilled').value;
  const retry = await s.createBooking(input(winner.request_key), c);
  assert.equal(retry.id, winner.id);
  await assert.rejects(
    s.createBooking({ ...input(winner.request_key), company: 'Changed' }, c),
    (e) => e.status === 409,
  );
  await assert.rejects(
    s.createBooking(
      input('buffer-overlap-request', new Date(Date.parse(slot.start) + 30 * 60000).toISOString()),
      c,
    ),
    (e) => e.status === 409,
  );
  const token = s.tokenFor(winner.id, c);
  await assert.rejects(s.managedBooking(token + 'x', c), (e) => e.status === 403);
  assert.equal((await s.managedBooking(token, c)).id, winner.id);
  let current = await s.changeBooking(
    {
      token,
      action: 'reschedule',
      start: slots.find((x) => Date.parse(x.start) > Date.parse(slot.start) + 90 * 60000).start,
      version: 1,
      requestKey: 'reschedule-request-key',
    },
    c,
  );
  assert.equal(current.version, 2);
  assert.equal(
    (
      await s.changeBooking(
        {
          token,
          action: 'reschedule',
          start: current.start_at.toISOString(),
          version: 1,
          requestKey: 'reschedule-request-key',
        },
        c,
      )
    ).version,
    2,
  );
  await assert.rejects(
    s.changeBooking({ token, action: 'cancel', version: 1, requestKey: 'stale-cancel-request' }, c),
    (e) => e.status === 409,
  );
  let count = 0;
  await mail.flushNotifications(c, 1, async () => {
    throw new Error('provider secret must not be stored');
  });
  const [pending] =
    await sql`select * from cwx_booking_notifications where booking_id=${winner.id} and booking_version=2 and attempts=1`;
  assert.equal(pending.status, 'pending');
  assert.ok(!pending.last_error.includes('secret'));
  await sql`update cwx_booking_notifications set next_at=now() where status='pending' and kind!='reminder'`;
  const sent = await mail.flushNotifications(c, 6, async (payload) => {
    count++;
    assert.equal(payload.to.length, 1);
    if (payload.to[0].email === 'qa@example.com') {
      assert.ok(!payload.htmlContent.includes('internal@example.com'));
      assert.ok(!payload.htmlContent.includes('A test consultation'));
    }
    assert.ok(payload.attachment[0].content);
    return `mock-${count}`;
  });
  assert.equal(sent.sent, 2);
  await mail.deliveryEvent({ 'message-id': 'mock-1', event: 'delivered' }, c);
  await mail.deliveryEvent({ 'message-id': 'mock-1', event: 'hard_bounce' }, c);
  const [delivered] = await sql`select status from cwx_booking_notifications where message_id='mock-1'`;
  assert.equal(delivered.status, 'delivered');
  current = await s.changeBooking(
    { token, action: 'cancel', version: 2, requestKey: 'cancel-request-key' },
    c,
  );
  assert.equal(current.status, 'cancelled');
  assert.equal(
    (await s.changeBooking({ token, action: 'cancel', version: 2, requestKey: 'cancel-request-key' }, c))
      .status,
    'cancelled',
  );
  assert.ok(
    (await s.availability(c)).some((x) => x.start === slot.start),
    'Cancellation releases original slot',
  );
  await s.createBooking(input('new-reservation-after-cancel'), c);
  await sql`update cwx_bookings set manage_expires_at=now()-interval '1 minute' where id=${winner.id}`;
  await assert.rejects(s.managedBooking(token, c), (e) => e.status === 403);
  await assert.rejects(
    s.createBooking({ ...input('bad-consent-request'), consent: false }, c),
    (e) => e.status === 400,
  );
  await assert.rejects(
    s.createBooking({ ...input('bad-field-request'), details: {} }, c),
    (e) => e.status === 400,
  );
  // Exercise the endpoint boundary with isolated persistence and a strict mail stub.
  const savedEnv = { ...process.env },
    originalFetch = globalThis.fetch;
  try {
    Object.assign(process.env, {
      BOOKING_ENABLED: 'true',
      BOOKING_WORKER_ENABLED: 'true',
      BOOKING_DATABASE_URL: url,
      BOOKING_TOKEN_SECRET: c.tokenSecret,
      BOOKING_WORKER_SECRET: c.workerSecret,
      BREVO_API_KEY: 'mock-only',
      BREVO_SENDER_EMAIL: c.senderEmail,
      BREVO_WEBHOOK_SECRET: 'test-webhook-secret-not-for-production',
      BOOKING_NOTICE_HOURS: '0',
    });
    globalThis.fetch = async (target) => {
      assert.equal(String(target), 'https://api.brevo.com/v3/smtp/email', 'No unexpected network call');
      return Response.json({ messageId: 'endpoint-mock-message' });
    };
    const endpoint = await v.ssrLoadModule('/src/pages/api/booking/[action].ts');
    const request = (action, body, headers = {}) =>
      endpoint.POST({
        params: { action },
        request: new Request(`https://example.com/api/booking/${action}`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', ...headers },
          body: JSON.stringify(body),
        }),
      });
    const available = await endpoint.GET({
      params: { action: 'availability' },
      request: new Request('https://example.com/api/booking/availability'),
    });
    assert.equal(available.status, 200);
    const listing = await available.json();
    assert.equal(listing.enabled, true);
    assert.ok(!JSON.stringify(listing).includes('qa@example.com'));
    assert.equal((await request('worker', {})).status, 401);
    assert.equal((await request('webhook', {})).status, 401);
    assert.equal((await request('create', [], {})).status, 400);
    assert.equal((await request('create', {}, { origin: 'https://invalid.example' })).status, 403);
    const created = await request('create', input('endpoint-create-request-key', listing.slots.at(-1).start));
    assert.equal(created.status, 201);
    const result = await created.json();
    assert.equal(result.booking.status, 'confirmed');
    assert.ok(result.booking.manageToken);
    assert.equal(created.headers.get('cache-control'), 'no-store');
    const privateResult = await request('manage', { token: result.booking.manageToken });
    assert.equal(privateResult.status, 200);
    assert.equal((await request('manage', { token: 'invalid' })).status, 403);
  } finally {
    globalThis.fetch = originalFetch;
    for (const key of Object.keys(process.env)) if (!(key in savedEnv)) delete process.env[key];
    Object.assign(process.env, savedEnv);
  }
  console.log(
    JSON.stringify(
      {
        passed: true,
        checks: [
          'DST skipped/repeated times',
          'IST conversion',
          'simultaneous reservation exclusion',
          'buffer overlap',
          'idempotent retries',
          'payload mismatch rejection',
          'token integrity and expiration',
          'reschedule/stale versions',
          'cancellation and slot release',
          'durable notification retry',
          'separate recipients and calendar attachment',
          'delivery callback precedence',
          'input and consent validation',
          'API origin, shape, privacy, authentication and configured booking flow',
        ],
        actualEmailSent: false,
      },
      null,
      2,
    ),
  );
  await store.closeBookingDb();
} finally {
  await sql.end();
  await v.close();
}

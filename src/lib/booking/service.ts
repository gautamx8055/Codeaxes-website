import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { services } from '../../data/services';
import { industries } from '../../data/industries';
import { RequestInputError } from '../request-input';
import { emailPattern, validTimeZone, type BookingConfig } from './config';
import { bookingDb, type BookingRow } from './store';
import { candidateSlots, intersects } from './time';
function fail(message: string, status = 400): never {
  throw new RequestInputError(message, status);
}
export function secureEqual(a: string, b: string) {
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export const tokenFor = (id: string, c: BookingConfig) =>
  `${id}.${createHmac('sha256', c.tokenSecret).update(id).digest('base64url')}`;
export function tokenId(token: unknown, c: BookingConfig) {
  if (typeof token !== 'string' || token.length > 160) fail('Invalid management link.', 403);
  const id = (token as string).split('.')[0];
  if (!/^[a-f0-9-]{36}$/.test(id) || !secureEqual(token as string, tokenFor(id, c)))
    fail('Invalid management link.', 403);
  return id;
}
const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
function field(b: Record<string, unknown>, key: string, max: number, min = 0) {
  const v = b[key];
  if (typeof v !== 'string') fail(`Check ${key}.`);
  const s = (v as string).trim();
  if (s.length < min || s.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s))
    fail(`Check ${key}.`);
  return s;
}
export function bookingInput(b: Record<string, unknown>) {
  const name = field(b, 'name', 100, 2),
    email = field(b, 'email', 254, 5).toLowerCase(),
    company = field(b, 'company', 150, 2),
    service = field(b, 'service', 100, 1),
    industry = field(b, 'industry', 100, 1),
    details = field(b, 'details', 4000, 20),
    timeZone = field(b, 'timeZone', 80, 1),
    start = field(b, 'start', 40, 1),
    requestKey = field(b, 'requestKey', 80, 16),
    source = field(b, 'source', 400);
  if (!emailPattern.test(email) || /[\r\n]/.test(name + email + company)) fail('Check your name and email.');
  if (!validTimeZone(timeZone)) fail('Select a valid timezone.');
  if (!services.some((x) => x.slug === service) && service !== 'not-sure') fail('Select a service.');
  if (!industries.some((x) => x.slug === industry) && industry !== 'not-sure') fail('Select an industry.');
  if (b.consent !== true || b.website) fail('Confirm permission to reply.');
  if (!/^[a-zA-Z0-9-]+$/.test(requestKey)) fail('Invalid request reference.');
  return {
    name,
    email,
    company,
    service,
    industry,
    details,
    timeZone,
    start,
    requestKey,
    source: source.startsWith('/') && !source.startsWith('//') ? source : '/book-consultation',
  };
}
export function publicBooking(b: BookingRow, c: BookingConfig) {
  return {
    reference: b.id,
    status: b.status,
    version: b.version,
    start: b.start_at.toISOString(),
    end: b.end_at.toISOString(),
    timeZone: b.visitor_timezone,
    service: b.service,
    manageToken: tokenFor(b.id, c),
    meeting: c.meetingUrl || c.meetingLabel,
  };
}
export async function availability(c: BookingConfig, now = Date.now()) {
  const slots = candidateSlots(c, now);
  if (!slots.length) return [];
  const db = bookingDb(c);
  const busy =
    await db`select lower(occupied) as start,upper(occupied) as end from cwx_bookings where host_id=${c.hostId} and status='confirmed' and occupied && tstzrange(${slots[0].busyStart},${slots.at(-1)!.busyEnd},'[)')`;
  return slots
    .filter(
      (s) =>
        !busy.some((b) =>
          intersects(s.busyStart, s.busyEnd, new Date(b.start).toISOString(), new Date(b.end).toISOString()),
        ),
    )
    .map(({ start, end }) => ({ start, end }));
}
async function enqueue(tx: any, b: BookingRow, c: BookingConfig, kind: string) {
  const recipients = [
    { type: 'visitor', address: b.email },
    ...c.recipients.map((address) => ({ type: 'internal', address })),
  ];
  for (const r of recipients)
    await tx`insert into cwx_booking_notifications(id,booking_id,booking_version,kind,recipient_type,to_address) values(${randomUUID()},${b.id},${b.version},${kind},${r.type},${r.address}) on conflict do nothing`;
  if (c.reminders && b.status === 'confirmed') {
    const when = new Date(b.start_at.getTime() - c.reminderHours * 3600000);
    if (when.getTime() > Date.now())
      await tx`insert into cwx_booking_notifications(id,booking_id,booking_version,kind,recipient_type,to_address,next_at) values(${randomUUID()},${b.id},${b.version},'reminder','visitor',${b.email},${when}) on conflict do nothing`;
  }
}
export async function createBooking(b: Record<string, unknown>, c: BookingConfig) {
  const i = bookingInput(b),
    fingerprint = hash(i),
    db = bookingDb(c);
  const existing = async () => {
    const [row] = await db<BookingRow[]>`select * from cwx_bookings where request_key=${i.requestKey}`;
    if (row && row.request_fingerprint !== fingerprint)
      fail('This request reference was already used. Refresh and try again.', 409);
    return row;
  };
  const previous = await existing();
  if (previous) return previous;
  const slot = candidateSlots(c).find((s) => s.start === i.start);
  if (!slot) fail('That time is no longer available. Choose another time.', 409);
  try {
    return await db.begin(async (tx) => {
      const [row] = await tx<
        BookingRow[]
      >`insert into cwx_bookings(id,request_key,request_fingerprint,host_id,start_at,end_at,occupied,name,email,company,service,industry,details,visitor_timezone,enquiry_consent,source_path,manage_expires_at) values(${randomUUID()},${i.requestKey},${fingerprint},${c.hostId},${slot.start},${slot.end},tstzrange(${slot.busyStart},${slot.busyEnd},'[)'),${i.name},${i.email},${i.company},${i.service},${i.industry},${i.details},${i.timeZone},true,${i.source},${new Date(Date.parse(slot.start) + 86400000)}) returning *`;
      await enqueue(tx, row, c, 'confirmation');
      return row;
    });
  } catch (e: any) {
    if (e.code === '23505') {
      const row = await existing();
      if (row) return row;
    }
    if (e.code === '23P01') fail('Someone just reserved that time. Choose another time.', 409);
    throw e;
  }
}
export async function managedBooking(token: unknown, c: BookingConfig) {
  const id = tokenId(token, c),
    db = bookingDb(c);
  const [row] = await db<BookingRow[]>`select * from cwx_bookings where id=${id}`;
  if (!row || row.manage_expires_at.getTime() < Date.now())
    fail('This management link has expired. Contact Codeaxes for help.', 403);
  return row;
}
export async function changeBooking(b: Record<string, unknown>, c: BookingConfig) {
  const id = tokenId(b.token, c),
    action = field(b, 'action', 20),
    key = field(b, 'requestKey', 80, 16);
  if (!['cancel', 'reschedule'].includes(action)) fail('Invalid action.');
  const fingerprint = hash([action, b.start, b.version]);
  const db = bookingDb(c);
  try {
    return await db.begin(async (tx) => {
      const [row] = await tx<BookingRow[]>`select * from cwx_bookings where id=${id} for update`;
      if (!row || row.manage_expires_at.getTime() < Date.now()) fail('Management link expired.', 403);
      if (row.last_operation_key === key) {
        if (row.last_operation_fingerprint !== fingerprint) fail('Request reference reused.', 409);
        return row;
      }
      if (action === 'cancel' && row.status === 'cancelled') return row;
      if (row.status !== 'confirmed' || row.start_at.getTime() <= Date.now())
        fail('Contact Codeaxes to change this appointment.', 409);
      if (b.version !== row.version) fail('This appointment changed. Reload its details.', 409);
      const slot = action === 'reschedule' ? candidateSlots(c).find((s) => s.start === b.start) : undefined;
      if (action === 'reschedule' && !slot) fail('Choose another available time.', 409);
      const [updated] = slot
        ? await tx<
            BookingRow[]
          >`update cwx_bookings set start_at=${slot.start},end_at=${slot.end},occupied=tstzrange(${slot.busyStart},${slot.busyEnd},'[)'),version=version+1,last_operation_key=${key},last_operation_fingerprint=${fingerprint},manage_expires_at=${new Date(Date.parse(slot.start) + 86400000)},updated_at=now() where id=${id} returning *`
        : await tx<
            BookingRow[]
          >`update cwx_bookings set status='cancelled',version=version+1,last_operation_key=${key},last_operation_fingerprint=${fingerprint},updated_at=now() where id=${id} returning *`;
      await tx`update cwx_booking_notifications set status='cancelled',updated_at=now() where booking_id=${id} and status in ('pending','sending')`;
      await enqueue(tx, updated, c, slot ? 'rescheduled' : 'cancelled');
      return updated;
    });
  } catch (e: any) {
    if (e.code === '23P01') fail('That time was just reserved. Choose another time.', 409);
    throw e;
  }
}
export async function rateLimit(c: BookingConfig, request: Request, action: string) {
  const ip =
    request.headers.get('x-vercel-forwarded-for')?.split(',')[0] ||
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    'unknown';
  const key = createHmac('sha256', c.tokenSecret).update(`${action}:${ip}`).digest('hex'),
    db = bookingDb(c);
  const [r] =
    await db`insert into cwx_booking_rate_limits(bucket_key,window_start,hits) values(${key},now(),1) on conflict(bucket_key) do update set hits=case when cwx_booking_rate_limits.window_start<now()-interval '15 minutes' then 1 else cwx_booking_rate_limits.hits+1 end,window_start=case when cwx_booking_rate_limits.window_start<now()-interval '15 minutes' then now() else cwx_booking_rate_limits.window_start end returning hits`;
  if (r.hits > (action === 'availability' ? 90 : 20)) fail('Too many requests. Please try again later.', 429);
}

import { site } from '../../data/site';
export type BookingConfig = {
  enabled: boolean;
  databaseUrl: string;
  tokenSecret: string;
  workerSecret: string;
  webhookSecret: string;
  brevoKey: string;
  senderEmail: string;
  senderName: string;
  recipients: string[];
  baseUrl: string;
  hostId: string;
  timeZone: string;
  weekdays: number[];
  startMinute: number;
  endMinute: number;
  duration: number;
  step: number;
  bufferBefore: number;
  bufferAfter: number;
  noticeHours: number;
  horizonDays: number;
  blockedDates: string[];
  meetingUrl: string;
  meetingLabel: string;
  reminders: boolean;
  reminderHours: number;
};
const env = (name: string) => String(process.env[name] ?? import.meta.env[name] ?? '').trim();
const integer = (name: string, fallback: number, min: number, max: number) => {
  const raw = env(name);
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) throw new Error(`Invalid ${name}`);
  return n;
};
export const validTimeZone = (value: string) => {
  try {
    new Intl.DateTimeFormat('en', { timeZone: value }).format();
    return true;
  } catch {
    return false;
  }
};
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function minute(name: string, fallback: string) {
  const value = env(name) || fallback;
  if (!/^\d{2}:\d{2}$/.test(value)) throw new Error(`Invalid ${name}`);
  const [h, m] = value.split(':').map(Number);
  if (h > 23 || m > 59) throw new Error(`Invalid ${name}`);
  return h * 60 + m;
}
export function bookingConfig(): BookingConfig {
  const timeZone = env('BOOKING_TIMEZONE') || 'Asia/Kolkata';
  if (!validTimeZone(timeZone)) throw new Error('Invalid booking timezone');
  const recipients = (env('BOOKING_INTERNAL_EMAILS') || site.email)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (recipients.length > 8 || recipients.some((s) => !emailPattern.test(s)))
    throw new Error('Invalid booking recipients');
  const senderEmail = env('BREVO_SENDER_EMAIL');
  if (senderEmail && !emailPattern.test(senderEmail)) throw new Error('Invalid sender');
  const baseUrl = (env('BOOKING_BASE_URL') || site.url).replace(/\/$/, '');
  const url = new URL(baseUrl);
  if (url.protocol !== 'https:' && !['127.0.0.1', 'localhost'].includes(url.hostname))
    throw new Error('Booking URL must use HTTPS');
  const meetingUrl = env('BOOKING_MEETING_URL');
  if (meetingUrl && new URL(meetingUrl).protocol !== 'https:') throw new Error('Meeting URL must use HTTPS');
  const weekdays = (env('BOOKING_WEEKDAYS') || '1,2,3,4,5').split(',').map(Number);
  if (!weekdays.length || weekdays.some((x) => !Number.isInteger(x) || x < 0 || x > 6))
    throw new Error('Invalid working days');
  const startMinute = minute('BOOKING_START_TIME', '09:00'),
    endMinute = minute('BOOKING_END_TIME', '18:00');
  if (endMinute <= startMinute) throw new Error('Invalid working hours');
  const blockedDates = env('BOOKING_BLOCKED_DATES').split(',').filter(Boolean);
  if (blockedDates.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) throw new Error('Invalid blocked dates');
  const config: BookingConfig = {
    enabled: env('BOOKING_ENABLED') === 'true' && env('BOOKING_WORKER_ENABLED') === 'true',
    databaseUrl: env('BOOKING_DATABASE_URL'),
    tokenSecret: env('BOOKING_TOKEN_SECRET'),
    workerSecret: env('BOOKING_WORKER_SECRET'),
    webhookSecret: env('BREVO_WEBHOOK_SECRET'),
    brevoKey: env('BREVO_API_KEY'),
    senderEmail,
    senderName: env('BREVO_SENDER_NAME') || site.name,
    recipients,
    baseUrl,
    hostId: env('BOOKING_HOST_ID') || 'codeaxes-consultation',
    timeZone,
    weekdays,
    startMinute,
    endMinute,
    duration: integer('BOOKING_DURATION_MINUTES', 30, 15, 120),
    step: integer('BOOKING_SLOT_STEP_MINUTES', 15, 5, 60),
    bufferBefore: integer('BOOKING_BUFFER_BEFORE_MINUTES', 0, 0, 120),
    bufferAfter: integer('BOOKING_BUFFER_AFTER_MINUTES', 15, 0, 120),
    noticeHours: integer('BOOKING_NOTICE_HOURS', 24, 0, 168),
    horizonDays: integer('BOOKING_HORIZON_DAYS', 30, 1, 90),
    blockedDates,
    meetingUrl,
    meetingLabel:
      env('BOOKING_MEETING_LABEL') ||
      'Online consultation; reply to the confirmation email to arrange joining details.',
    reminders: env('BOOKING_REMINDERS_ENABLED') === 'true',
    reminderHours: integer('BOOKING_REMINDER_HOURS', 24, 1, 168),
  };
  return config;
}
export function bookingReady(c: BookingConfig) {
  return (
    c.enabled &&
    Boolean(
      c.databaseUrl &&
      c.tokenSecret.length >= 32 &&
      c.workerSecret.length >= 32 &&
      c.brevoKey &&
      c.senderEmail,
    )
  );
}

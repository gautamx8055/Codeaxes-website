import postgres from 'postgres';
import type { BookingConfig } from './config';
export type BookingRow = {
  id: string;
  request_key: string;
  request_fingerprint: string;
  host_id: string;
  start_at: Date;
  end_at: Date;
  status: 'confirmed' | 'cancelled';
  version: number;
  name: string;
  email: string;
  company: string;
  service: string;
  industry: string;
  details: string;
  visitor_timezone: string;
  source_path: string;
  manage_expires_at: Date;
  last_operation_key: string | null;
  last_operation_fingerprint: string | null;
  created_at: Date;
  updated_at: Date;
};
export type NotificationRow = {
  id: string;
  booking_id: string;
  booking_version: number;
  kind: 'confirmation' | 'rescheduled' | 'cancelled' | 'reminder';
  recipient_type: 'visitor' | 'internal';
  to_address: string;
  attempts: number;
  message_id: string | null;
};
let connection: ReturnType<typeof postgres> | undefined,
  connectionUrl = '';
export function bookingDb(c: BookingConfig) {
  if (!c.databaseUrl) throw new Error('Booking database unavailable');
  if (!connection || connectionUrl !== c.databaseUrl) {
    const url = new URL(c.databaseUrl);
    if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Invalid booking database');
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    connection = postgres(c.databaseUrl, {
      max: 4,
      idle_timeout: 20,
      connect_timeout: 8,
      prepare: false,
      ssl: local ? false : { rejectUnauthorized: true },
    });
    connectionUrl = c.databaseUrl;
  }
  return connection;
}
export async function closeBookingDb() {
  await connection?.end({ timeout: 2 });
  connection = undefined;
  connectionUrl = '';
}

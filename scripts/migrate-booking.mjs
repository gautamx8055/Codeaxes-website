import postgres from 'postgres';
import { readFile } from 'node:fs/promises';
const url = process.env.BOOKING_DATABASE_URL;
if (!url) throw new Error('Set BOOKING_DATABASE_URL explicitly.');
const local = ['127.0.0.1', 'localhost', '[::1]'].includes(new URL(url).hostname);
const sql = postgres(url, { max: 1, ssl: local ? false : { rejectUnauthorized: true } });
try {
  await sql.begin(async (tx) => {
    await tx.unsafe(
      await readFile(new URL('../data/migrations/001-consultation-booking.sql', import.meta.url), 'utf8'),
    );
  });
  console.log('Booking schema applied.');
} finally {
  await sql.end();
}

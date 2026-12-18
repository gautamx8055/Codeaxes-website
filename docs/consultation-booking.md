# Consultation booking operations

The custom flow lives at `/book-consultation`, in the hero popup, and on Contact. Existing enquiries continue to use the approved Formspree endpoint. With scheduling disabled or unavailable, visitors can send an enquiry to arrange a time. No public slots or reservations are simulated.

## Activation

1. Create a dedicated PostgreSQL database supporting `btree_gist`. Set `BOOKING_DATABASE_URL` in the server environment, then run `node scripts/migrate-booking.mjs` against that explicit database. Review migration permissions first. No DDL runs on a visitor request.
2. Configure the server-only variables in `.env.example`. Generate independent random secrets of at least 32 characters for token signing, the worker and webhook. Keep them out of source, browser bundles and query strings. Set the canonical HTTPS base URL for the deployment.
3. In Brevo, verify the sending domain/sender and set the API key and sender email. Internal recipients default to `codeaxesonly@gmail.com`; change `BOOKING_INTERNAL_EMAILS` if required. Visitor and internal emails are separate messages. Reply-To is the published Codeaxes address.
4. Configure a trusted scheduler to POST `/api/booking/worker` every minute with `Authorization: Bearer <BOOKING_WORKER_SECRET>`. This is a server-to-server request. Do not put this secret in the URL. Each call is bounded; monitor pending/failed jobs and repeat calls to drain a queue. An authenticated Brevo callback at `/api/booking/webhook` uses its own Bearer token (`BREVO_WEBHOOK_SECRET`); configure Brevo webhook `auth.type=bearer`. Subscribe to delivered and bounce/blocked/invalid/error events. Disable email open/click tracking for these private management links.
5. Verify timezone, hours, notice, buffers, unavailable dates, duration and meeting instructions. Defaults: 30 minutes, weekdays 09:00–18:00 Asia/Kolkata, 24-hour notice, 15-minute after-buffer, 30-day horizon. Availability is owner-managed. It does not sync with Google/Outlook or detect outside meetings. Block affected dates before enabling it; changing hours/dates does not move existing bookings.
6. Set `BOOKING_WORKER_ENABLED=true` and `BOOKING_ENABLED=true` only after the worker is running. Make one authorized real test booking; verify the visitor and internal inboxes, calendar attachments, management/cancel/reschedule links and delivery statuses. Actual inbox delivery has not been tested without the account. Turn on reminders only once the worker is monitored. No real test emails were sent during development.

For local integration tests use **only** an isolated local database named `codeaxes_booking_test` and run `BOOKING_TEST_DATABASE_URL=postgres://…/codeaxes_booking_test node scripts/verify-booking.mjs`. The script deliberately refuses remote databases and truncates only its isolated test tables. Delivery is mocked; no Brevo request is made.

## Persistence and recovery

Bookings store UTC instants plus the visitor IANA timezone. Local availability conversion handles skipped and repeated DST times. A PostgreSQL exclusion constraint protects the occupied time range, including buffers, across processes and concurrent requests. A stable request key and fingerprint prevent duplicate reservations; cancellation and rescheduling serialize on the booking row and reject stale versions.

A committed booking creates durable notification jobs. A bounded immediate send attempts one due job; the authenticated worker retries pending jobs using exponential backoff, up to eight attempts. API acceptance is stored as `sent`; authenticated callbacks record `delivered` or `bounced`. Early callbacks are persisted and reconciled later. Provider idempotency keys are stable per job. Transactional outbox delivery is at least once; provider deduplication has a finite window, so a crash at the provider/commit boundary can still require operator reconciliation. A failed email does not delete the reservation.

Inspect without exposing visitor details:

```sql
SELECT status, count(*) FROM cwx_booking_notifications GROUP BY status;
SELECT kind, attempts, last_error FROM cwx_booking_notifications WHERE status='failed';
```

After correcting a provider problem, an operator can reset a specific reviewed failed job to `pending` with `attempts=0,next_at=now()`. Check Brevo's message history before replaying an ambiguous send. Do not replay cancelled/outdated versions. Store the Brevo message ID in support records, not the management token.

Private management links put their signed token in the fragment; the client removes it after reading and sends it only in POST bodies. They expire 24 hours after the appointment start. Analytics/chat do not run on the management page, which is noindex and excluded from the sitemap. Token-secret rotation invalidates existing management links; provide email support for affected visitors.

Keep the app behind a trusted proxy that overwrites forwarded IP headers (Vercel supplies its own). Persistent hashed-IP buckets rate-limit requests. Logs intentionally omit names, email, details, tokens and provider response bodies. Restrict database access, configure backups and define retention with the owner before activation. Never expose the database or admin queries to the browser.

References: [Astro endpoints](https://docs.astro.build/en/guides/endpoints/), [Brevo transactional messages](https://developers.brevo.com/docs/send-a-transactional-email), [authenticated webhooks](https://developers.brevo.com/docs/secured-webhooks), [Brevo idempotency](https://developers.brevo.com/docs/heterogenous-versions-batch-emails).

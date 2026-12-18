-- Apply explicitly to the configured booking database. No production migration runs on a web request.
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE IF NOT EXISTS cwx_bookings (
 id uuid PRIMARY KEY,
 request_key text NOT NULL UNIQUE,
 request_fingerprint text NOT NULL,
 host_id text NOT NULL,
 start_at timestamptz NOT NULL,
 end_at timestamptz NOT NULL,
 occupied tstzrange NOT NULL,
 status text NOT NULL DEFAULT 'confirmed' CHECK(status IN ('confirmed','cancelled')),
 version integer NOT NULL DEFAULT 1,
 name text NOT NULL,
 email text NOT NULL,
 company text NOT NULL,
 service text NOT NULL,
 industry text NOT NULL,
 details text NOT NULL,
 visitor_timezone text NOT NULL,
 enquiry_consent boolean NOT NULL CHECK(enquiry_consent),
 source_path text NOT NULL,
 manage_expires_at timestamptz NOT NULL,
 last_operation_key text,
 last_operation_fingerprint text,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK(end_at>start_at),
 CONSTRAINT cwx_no_overlapping_consultations EXCLUDE USING gist (host_id WITH =, occupied WITH &&) WHERE(status='confirmed')
);
CREATE TABLE IF NOT EXISTS cwx_booking_notifications (
 id uuid PRIMARY KEY,
 booking_id uuid NOT NULL REFERENCES cwx_bookings(id),
 booking_version integer NOT NULL,
 kind text NOT NULL CHECK(kind IN ('confirmation','rescheduled','cancelled','reminder')),
 recipient_type text NOT NULL CHECK(recipient_type IN ('visitor','internal')),
 to_address text NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sending','sent','delivered','bounced','failed','cancelled')),
 attempts integer NOT NULL DEFAULT 0,
 next_at timestamptz NOT NULL DEFAULT now(),
 lease_until timestamptz,
 message_id text,
 last_error text,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(booking_id,booking_version,kind,recipient_type,to_address)
);
CREATE INDEX IF NOT EXISTS cwx_booking_notification_due ON cwx_booking_notifications(next_at) WHERE status IN ('pending','sending');
CREATE INDEX IF NOT EXISTS cwx_booking_notification_message ON cwx_booking_notifications(message_id);
CREATE TABLE IF NOT EXISTS cwx_booking_rate_limits (bucket_key text PRIMARY KEY, window_start timestamptz NOT NULL, hits integer NOT NULL);
-- Events may arrive before the send transaction stores its provider message ID.
CREATE TABLE IF NOT EXISTS cwx_booking_delivery_events (message_id text NOT NULL,status text NOT NULL CHECK(status IN ('delivered','bounced')),created_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(message_id,status));

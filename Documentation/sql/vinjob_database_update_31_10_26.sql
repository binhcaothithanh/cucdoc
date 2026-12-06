-- ============================================================================
-- VIN.JOB / EXISTING db_cucdoc DATABASE
-- Booking + availability + payment + cancellation + rating update
-- Based on the supplied db_cucdoc.sql (MySQL 8.0 / InnoDB / utf8mb4).
--
-- IMPORTANT:
-- 1. BACK UP THE DATABASE BEFORE RUNNING.
-- 2. Test on a copy/staging database first.
-- 3. This is a migration script, not a clean database dump.
-- 4. It deliberately keeps existing table names and most legacy columns.
-- 5. No foreign keys are added, matching the current database's soft-link style.
-- 6. The script preserves booking_date/start_time/end_time as nullable legacy
--    columns for old records, but the new booking flow must not require them.
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+00:00';

START TRANSACTION;

-- --------------------------------------------------------------------------
-- 1. USERS: canonical availability/account state.
-- Old: active, offline, busy, ban
-- New: available, busy, banned
-- `available`/`busy` are Provider availability; `banned` means platform ban.
-- --------------------------------------------------------------------------

ALTER TABLE `users`
  MODIFY `status` enum(
    'active','offline','busy','ban','available','banned'
  ) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'available'
  COMMENT 'Provider availability/account restriction: available, busy, banned. active/offline/ban are legacy values during migration';

UPDATE `users`
SET `status` = CASE
  WHEN `status` IN ('active','offline') THEN 'available'
  WHEN `status` = 'ban' THEN 'banned'
  ELSE `status`
END;

ALTER TABLE `users`
  MODIFY `status` enum('available','busy','banned')
  COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'available'
  COMMENT 'Canonical availability/account state: available, busy, banned';

-- --------------------------------------------------------------------------
-- 2. BOOKINGS: new lifecycle and timestamps.
-- `confirmed` becomes `accepted`; `disputed` becomes `payment_disputed`.
-- Old booking_date/start_time/end_time remain for backward compatibility,
-- but are nullable and must not be required by the new unscheduled flow.
-- `total_price` remains the immutable price snapshot at booking creation.
-- --------------------------------------------------------------------------

ALTER TABLE `bookings`
  MODIFY `status` enum(
    'pending',
    'confirmed',
    'accepted',
    'in_progress',
    'awaiting_payment',
    'payment_submitted',
    'payment_disputed',
    'completed',
    'rejected',
    'cancelled',
    'disputed'
  ) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending'
  COMMENT 'Booking lifecycle. confirmed/disputed are temporary legacy values during migration';

UPDATE `bookings`
SET `status` = CASE
  WHEN `status` = 'confirmed' THEN 'accepted'
  WHEN `status` = 'disputed' THEN 'payment_disputed'
  ELSE `status`
END;

-- If an older live database contains customer_finished, map it to awaiting_payment.
-- This update is safe even if no such row exists.
UPDATE `bookings`
SET `status` = 'awaiting_payment'
WHERE `status` = 'customer_finished';

ALTER TABLE `bookings`
  MODIFY `status` enum(
    'pending',
    'accepted',
    'in_progress',
    'awaiting_payment',
    'payment_submitted',
    'payment_disputed',
    'completed',
    'rejected',
    'cancelled'
  ) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending'
  COMMENT 'pending, accepted, in_progress, awaiting_payment, payment_submitted, payment_disputed, completed, rejected, cancelled';

-- Existing rows that were confirmed before migration get a best-effort accepted_at.
ALTER TABLE `bookings`
  ADD COLUMN `accepted_at` datetime DEFAULT NULL
    COMMENT 'When Provider accepted the Booking; one-hour Customer cancellation timer starts here',
  ADD COLUMN `started_at` datetime DEFAULT NULL
    COMMENT 'When Provider pressed Start; Provider becomes busy',
  ADD COLUMN `completed_at` datetime DEFAULT NULL
    COMMENT 'When Provider pressed Complete; Service work finished',
  ADD COLUMN `payment_submitted_at` datetime DEFAULT NULL
    COMMENT 'When Customer submitted payment information/evidence',
  ADD COLUMN `payment_confirmed_at` datetime DEFAULT NULL
    COMMENT 'When Provider confirmed money was received';

UPDATE `bookings`
SET `accepted_at` = `updated_at`
WHERE `status` = 'accepted' AND `accepted_at` IS NULL;

-- New flow does not schedule a date/time. Keep old columns for old rows only.
ALTER TABLE `bookings`
  MODIFY `booking_date` date DEFAULT NULL
    COMMENT 'LEGACY: old scheduled date; new instant booking flow does not use it',
  MODIFY `start_time` time DEFAULT NULL
    COMMENT 'LEGACY: old scheduled start time; new flow does not use it',
  MODIFY `end_time` time DEFAULT NULL
    COMMENT 'LEGACY: old scheduled end time; new flow does not use it';

-- Keep old payment columns temporarily so existing screens/API do not break.
-- New canonical payment details are stored in booking_payments.
ALTER TABLE `bookings`
  MODIFY `payment_method` enum('vietqr','bank_transfer','cash','wallet')
    COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'bank_transfer'
    COMMENT 'LEGACY compatibility field; new payment details belong in booking_payments',
  MODIFY `payment_status` enum('unpaid','submitted','paid','disputed','refunded')
    COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'unpaid'
    COMMENT 'Legacy summary status; canonical payment record is booking_payments';

-- Remove the old single text cancellation field from new logic only after API
-- migration. Keep it physically for compatibility; do not write new cancellations here.
ALTER TABLE `bookings`
  MODIFY `cancellation_reason` text COLLATE utf8mb4_unicode_ci
    COMMENT 'LEGACY: new cancellation details are stored in booking_cancellations';

-- Useful indexes for Provider queue / active Booking checks / Customer history.
ALTER TABLE `bookings`
  ADD KEY `idx_provider_status_created` (`provider_id`,`status`,`created_at`),
  ADD KEY `idx_customer_status_created` (`customer_id`,`status`,`created_at`);

-- --------------------------------------------------------------------------
-- 3. CANCELLATION REASONS: lookup values. Use cancellation_reason_id.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `cancellation_reasons` (
  `id` int NOT NULL AUTO_INCREMENT,
  `reason_code` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Stable machine code used by API',
  `reason_name` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Human-readable reason shown in the app',
  `applies_to` enum('customer','provider','both') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'both'
    COMMENT 'Which party may select this reason',
  `is_active` tinyint(1) NOT NULL DEFAULT '1'
    COMMENT '1=available for selection, 0=disabled',
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_cancellation_reason_code` (`reason_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Lookup list of allowed Booking cancellation reasons';

INSERT IGNORE INTO `cancellation_reasons`
(`reason_code`,`reason_name`,`applies_to`,`is_active`,`sort_order`) VALUES
('customer_unreachable','Customer unreachable','provider',1,10),
('provider_unable','Provider unable to perform service','provider',1,20),
('service_not_possible','Service cannot be completed','both',1,30),
('scope_disagreement','Disagreement about service scope','both',1,40),
('customer_request','Customer requested cancellation','both',1,50),
('provider_request','Provider requested cancellation','provider',1,60),
('other','Other reason','both',1,99);

-- --------------------------------------------------------------------------
-- 4. BOOKING_CANCELLATIONS: one final cancellation record per Booking in MVP.
-- Do not expand bookings with many cancellation-only columns.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `booking_cancellations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `booking_id` int NOT NULL COMMENT 'Cancelled Booking ID',
  `cancelled_by` int NOT NULL COMMENT 'User ID who performed cancellation',
  `cancelled_role` enum('customer','provider','admin') COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Actor type; derive from authenticated user and Booking ownership',
  `cancellation_reason_id` int NOT NULL COMMENT 'Reference to cancellation_reasons.id',
  `cancellation_note` text COLLATE utf8mb4_unicode_ci
    COMMENT 'Additional explanation; required when reason is other',
  `previous_status` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Booking status immediately before cancellation',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
    COMMENT 'Cancellation timestamp',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_booking_cancellation` (`booking_id`),
  KEY `idx_cancelled_by_created` (`cancelled_by`,`created_at`),
  KEY `idx_cancellation_reason` (`cancellation_reason_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Cancellation audit details; Booking row itself is retained';

-- --------------------------------------------------------------------------
-- 5. BOOKING_PAYMENTS: one consolidated actual payment per Booking for MVP.
-- Actual amount can be lower/equal/higher than bookings.total_price.
-- total_price is never overwritten.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `booking_payments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `booking_id` int NOT NULL COMMENT 'One consolidated payment record per Booking',
  `payment_method` enum('bank_transfer','cash') COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Direct payment between Customer and Provider',
  `actual_amount` decimal(12,2) NOT NULL
    COMMENT 'Actual amount paid; may differ from bookings.total_price',
  `status` enum('submitted','confirmed','disputed') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'submitted'
    COMMENT 'submitted does not prove receipt; Provider confirmation makes it confirmed',
  `note` text COLLATE utf8mb4_unicode_ci
    COMMENT 'Optional payment note from Customer',
  `submitted_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP
    COMMENT 'When Customer reported payment',
  `confirmed_at` datetime DEFAULT NULL
    COMMENT 'When Provider confirmed actual receipt',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_booking_payment` (`booking_id`),
  KEY `idx_payment_status_submitted` (`status`,`submitted_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='MVP payment record; no wallet, escrow or automatic bank verification';

-- --------------------------------------------------------------------------
-- 6. PAYMENT_BILLS: zero or more image evidence files for a payment.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `payment_bills` (
  `id` int NOT NULL AUTO_INCREMENT,
  `payment_id` int NOT NULL COMMENT 'booking_payments.id',
  `uploaded_by` int NOT NULL COMMENT 'Customer user ID who uploaded evidence',
  `image_path` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Stored file path/filename; do not store raw image bytes in MySQL',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_payment_id` (`payment_id`),
  KEY `idx_uploaded_by` (`uploaded_by`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Payment evidence images; multiple files can be attached to one payment';

-- --------------------------------------------------------------------------
-- 7. BOOKING_REPORTS: reports by either participant (unpaid, cancellation issue,
-- service issue, etc.). A report is not an automatic fraud finding.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `booking_reports` (
  `id` int NOT NULL AUTO_INCREMENT,
  `booking_id` int NOT NULL COMMENT 'Booking being reported',
  `reporter_id` int NOT NULL COMMENT 'Authenticated Customer or Provider ID',
  `reporter_role` enum('customer','provider') COLLATE utf8mb4_unicode_ci NOT NULL,
  `reason_code` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL
    COMMENT 'Report category code',
  `note` text COLLATE utf8mb4_unicode_ci
    COMMENT 'Detailed report description',
  `evidence_path` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL
    COMMENT 'Optional evidence file path',
  `status` enum('open','reviewing','resolved','rejected') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'open',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_booking_report` (`booking_id`,`created_at`),
  KEY `idx_reporter` (`reporter_id`,`created_at`),
  KEY `idx_report_status` (`status`,`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Booking issue reports; backend must verify reporter is a Booking participant';

-- --------------------------------------------------------------------------
-- 8. RATES: keep existing name for Customer -> Service rating.
-- One rating per completed Booking. Weight applies ONLY to Service ratings.
-- --------------------------------------------------------------------------

ALTER TABLE `rates`
  ADD COLUMN `service_id` int DEFAULT NULL
    COMMENT 'Service being rated; copied from bookings.service_id',
  ADD COLUMN `weight` decimal(5,2) NOT NULL DEFAULT '1.00'
    COMMENT 'Service-rating weight; MVP default 1.00, advanced risk weighting deferred',
  ADD COLUMN `updated_at` datetime DEFAULT NULL
    COMMENT 'Last score edit time; comment remains immutable through API';

UPDATE `rates` r
JOIN `bookings` b ON b.id = r.booking_id
SET r.service_id = b.service_id
WHERE r.service_id IS NULL;

ALTER TABLE `rates`
  ADD KEY `idx_service_rating` (`service_id`),
  ADD KEY `idx_customer_rating` (`customer_id`);

-- --------------------------------------------------------------------------
-- 9. USER_RATES: Provider -> Customer profile rating.
-- One rating per Provider-Customer pair, even across multiple Bookings.
-- This table is separate from `rates`; it has different uniqueness rules.
-- --------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `user_rates` (
  `id` int NOT NULL AUTO_INCREMENT,
  `provider_id` int NOT NULL COMMENT 'Provider who rates the Customer',
  `customer_id` int NOT NULL COMMENT 'Customer user profile being rated',
  `rating` tinyint unsigned NOT NULL COMMENT 'Score from 1 to 5',
  `comment` text COLLATE utf8mb4_unicode_ci
    COMMENT 'Review comment; immutable after creation through API',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT NULL
    COMMENT 'Last rating score edit time; comment remains unchanged',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_provider_customer_rating` (`provider_id`,`customer_id`),
  KEY `idx_customer_user_rating` (`customer_id`),
  CONSTRAINT `chk_user_rates_rating` CHECK (`rating` BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Provider rating of Customer profile; only one per Provider-Customer pair';

-- --------------------------------------------------------------------------
-- 10. NOTES ABOUT LEGACY FIELDS/TABLES (intentionally not dropped here)
-- --------------------------------------------------------------------------
-- profiles.availability_status:
--   Legacy duplicate availability field. New booking logic must read/write
--   users.status only. Do not drop until profile APIs and frontend are audited.
--
-- bookings.cancellation_reason:
--   Legacy free-text field. New cancellations must use booking_cancellations
--   and cancellation_reason_id. Do not drop until old API/client is migrated.
--
-- bookings.payment_method/payment_status:
--   Legacy compatibility summary fields. New canonical payment detail is
--   booking_payments. Keep during API transition; later decide whether to drop.
--
-- bookings.booking_date/start_time/end_time:
--   Legacy scheduled booking fields. Nullable and unused by new instant flow.
--
-- services.status:
--   Keep existing values active/disabled/locked/deleted. If a Service has ever
--   been booked, disable it; do not physically delete it. New bookings require
--   status='active'.
--
-- No automatic cancellation analytics, risk scoring or ban rules are created
-- in this migration. Those are explicitly deferred until after MVP is smooth.

COMMIT;

-- ============================================================================
-- END MIGRATION
-- ============================================================================

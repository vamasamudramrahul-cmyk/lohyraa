# Booking Participant Notification Consistency — 2026-12-02

## Scope
Cross-module audit of booking lifecycle changes and the shared notification records. This is a simulation-only correction; it does not alter booking approval, cancellation, rescheduling, completion, payment reporting, or dispute rules.

## Finding
The shared `updateBooking` path previously selected a single notification recipient by checking whether the actor was the provider. For facilitator-controlled Admin actions, that fallback notified only the provider. The Admin counterpart-approval simulation can change a booking to Confirmed, so the hirer could miss the resulting status notification.

## Correction
- Added `getBookingNoticeRecipients` in `src/lib/simulation/booking-notifications.ts`.
- Provider-originated changes notify the hirer.
- Hirer-originated changes notify the provider.
- Admin-facilitated changes notify both participants.
- Unknown/system actors default to notifying both participants.
- Existing shared notification records, local simulation state, and activity history remain in use.

## Regression coverage
Added `booking-notifications.test.ts` with four recipient-selection cases.

## Boundaries preserved
- Admin counterpart approval remains explicitly facilitator-controlled and is not independent consent.
- No real booking, payment processing, payment verification, backend, database, or external notification service was added.
- Payment entries remain participant-reported and independent of completion.

## Verification
- TypeScript transpilation/syntax checks passed for all three changed source files.
- Vitest execution remains unavailable because the project-local Vitest executable is missing.
- Full build, project-wide type-check, and browser QA remain pending until dependencies are available.

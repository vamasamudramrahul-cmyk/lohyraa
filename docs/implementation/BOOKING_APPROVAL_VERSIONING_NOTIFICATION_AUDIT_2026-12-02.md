# Booking Approval, Versioning & Notification Audit — 2026-12-02

## Outcome

Corrected booking notification change detection so participant approval changes are treated as meaningful booking updates even when the overall booking status remains `Awaiting approval`.

## Defect addressed

The shared `updateBooking` path previously detected changes only to booking status, proposal version, or review. A first participant approval could change `providerApproved` or `hirerApproved` while leaving status as `Awaiting approval`; that update was persisted but did not generate the expected notification/activity event.

## Implementation

- Added `hasBookingNotificationChange` in `src/lib/simulation/booking-notifications.ts`.
- The helper detects status, proposal version, either participant approval flag, and review changes.
- `src/lib/simulation/store.tsx` now uses the helper before generating booking notices and activity events.
- Approval-only changes use the notification title `Booking approval updated`.
- Existing actor-to-recipient rules remain unchanged: the other participant is notified; Admin-facilitated changes notify both participants.
- Existing proposal version increment and approval reset behaviour remains unchanged in the booking workspace. Both participants must approve the same latest version before confirmation.
- Admin counterpart simulation remains explicitly labelled as facilitator-controlled simulation, not independent consent.

## Regression coverage added

- First approval detected even if status remains `Awaiting approval`.
- Second approval detected when the booking becomes `Confirmed`.
- New proposal version detected.
- Unchanged booking ignored.

## Scope safeguards

No new booking statuses, approval roles, backend, database, payment processing, or production consent mechanism was added. Existing shared local simulation state and business rules are preserved.

## Verification

- TypeScript `transpileModule` syntax checks: 3 changed TypeScript/TSX files, zero syntax diagnostics.
- Vitest execution remains pending because the project-local Vitest executable is unavailable.
- Full build, project-wide type-check, and browser QA remain pending because project-local Next.js and supporting dependencies are unavailable/incomplete.

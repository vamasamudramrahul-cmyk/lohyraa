# Shared Blind Review Workflow Integration

**Date:** 2026-12-02  
**Scope:** Provider Reviews & Ratings and Hirer Reviews & Ratings routes; completed-booking feedback.

## Source-backed rules

The approved Booking handoff requires reviews only after completed bookings and keeps each participant's individual feedback blind until the approved reveal stage. The implementation uses reciprocal submission as the reveal gate: both participants must submit feedback for the same completed booking before either review is displayed. The current source material inspected does not authorize numeric ratings, weighted scores, public reputation calculations, or a separate moderation decision workflow; none were added.

## Changes

- Added `ReviewRecord` to the existing simulation domain model and `reviews` to `SimulationState`.
- Added backward-compatible normalization so existing `lohyra.simulation.v1` browser data without a `reviews` array continues to load with an empty review collection.
- Added one shared `ReviewWorkspace` component used by `/hirer/reviews` and `/provider/reviews`.
- Each role sees only its own completed bookings and can submit one text review per booking (5–1000 characters).
- Submission validates the active persona, participant relationship, booking completion status, and duplicate submission inside the shared-state update.
- Before reciprocal submission, the author sees only their own submission state; the other participant's text remains hidden. Once both submit, both entries become visible together to the participants.
- Removed the previous hirer-only free-text review control from `BookingWorkspace`, preventing that legacy single-sided path from bypassing blind feedback.
- No database, backend, parallel state provider, public profile publication, star ratings, review scores, or moderation outcome was introduced.

## Verification

- Source inspection confirms both role routes use the same component and existing `SimulationProvider` state.
- Source inspection confirms only `Completed` bookings are eligible and each participant can submit once.
- Source inspection confirms the counterpart's text is not rendered until both records exist.
- Build, TypeScript, automated tests, and browser interaction tests remain unverified because the required Next.js, TypeScript, and Vitest executables are not present in the partial dependency installation.

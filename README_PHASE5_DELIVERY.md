# LOHYRA Phase 5 — Applications, Bookings & Marketplace Lifecycle

This is a cumulative simulation-only upgrade of the existing LOHYRA app. It retains the accepted Phase 1–4 implementation and adds guarded booking lifecycle transitions and route-role correction.

## Key changes
- Centralized booking transitions in `src/lib/simulation/booking-transitions.ts`.
- Guarded participant approval by actor identity and current proposal version.
- Confirmed bookings only after both participants approve the same proposal version.
- Guarded Admin counterpart approval simulation with explicit demo-only history wording.
- Rescheduling creates a new proposal version, resets both approvals, and retains previously confirmed terms while the new proposal is pending.
- Guarded cancellation, Provider completion declaration and Hirer completion confirmation.
- Booking detail route derives the participant role from the active persona when a booking ID is selected, so Provider detail access is not forced into Hirer mode.
- Existing local notification/activity generation remains in the shared `updateBooking` store path.
- Existing completion issue, application shortlisting, separate proposal creation and participant-reported payment workflows are retained.

## Verification status
- New tests: 8 in `booking-transitions.test.ts`.
- Domain typecheck and full source syntax scan are recorded in the Phase 5 report.
- Full Vitest suite, complete project TypeScript check, production build and browser acceptance require desktop verification because dependency installation did not complete in the preparation environment.

## Run locally
```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
```

All payment records remain participant-reported and unverified. Admin counterpart approval is facilitator-controlled simulation, not independent consent. No real booking, payment processing, messaging delivery, or backend service is introduced.

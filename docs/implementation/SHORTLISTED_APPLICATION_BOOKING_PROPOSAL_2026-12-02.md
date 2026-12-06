# Shortlisted Application → Booking Proposal Integration

Date: 2026-12-02

## Implemented workflow

- The requirement owner can create a separate booking proposal only for an application already marked `Shortlisted`.
- The proposal captures date, start/end time, price and notes from the Hirer rather than inserting a fabricated schedule.
- The booking retains `applicationId` so the new booking remains traceable to the originating application.
- The initial booking status is `Requested`; both `providerApproved` and `hirerApproved` begin `false`.
- The Provider receives a local demo notification explaining that the proposal is not confirmed until both participants approve the same version.
- The requirement remains open and the application remains shortlisted.
- Duplicate proposals, unauthorized Hirers, non-shortlisted applications, invalid schedules and invalid prices are rejected without state mutation.
- Booking workspace selection now honours the `?booking=` query parameter so the linked proposal can be opened directly from the requirement detail screen.

## Scope preserved

No booking is confirmed by shortlisting or proposal creation. Existing mutual approval, proposal-version reset, rescheduling, cancellation, completion, payment-reporting and Admin facilitator simulation rules remain unchanged. No database, backend, external messaging or payment processing was introduced.

## Files changed

- `src/lib/simulation/application-booking.ts` (new)
- `src/lib/simulation/application-booking.test.ts` (new)
- `src/components/hirer/requirement-detail.tsx`
- `src/components/booking/workspace.tsx`

## Verification

- TypeScript `transpileModule` syntax checks: passed for all four changed TypeScript/TSX files with zero syntax diagnostics.
- Focused Vitest tests added for proposal creation, initial unapproved state, requirement preservation, provider notification, authorization, shortlisted-only eligibility, duplicate prevention and invalid schedule/price rejection.
- Vitest execution, full Next build, project-wide type-check and browser QA remain pending: the project-local `vitest`, `next`, `tsc` and React dependencies are unavailable in the current `node_modules` installation.

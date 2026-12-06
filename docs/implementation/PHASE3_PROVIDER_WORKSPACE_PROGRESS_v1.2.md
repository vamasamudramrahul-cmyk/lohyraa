# LOHYRA Phase 3 — Provider Workspace Progress v1.2

**Baseline:** Cumulative Phase 1–3 working copy v1.1, accepted by the project owner on 4 December 2026 (75/75 tests, standalone TypeScript check clean, production build successful across 49 routes).

**Increment:** Provider dashboard accuracy, persona isolation and workspace navigation.

## Changes

### Provider dashboard summary
- Added an unread-notification metric scoped to notices addressed to the active Provider persona.
- Added an available-services metric derived from the saved Provider profile.
- Clarified that the open-requirements metric represents marketplace-wide open fictional requirements, not only requirements owned by the Provider.
- Clarified that application counts are the active Provider persona's own submissions.
- Ordered activity newest-first while placing invalid or legacy timestamps after valid dated activity.

### Persona isolation and navigation
- The Provider dashboard now presents an explicit role-selection state when the active persona is not a Provider; it does not display placeholder counts as if they belonged to another role.
- Replaced the hard-coded public profile link for Provider 01 with a route derived from the active Provider persona.
- Expanded workspace navigation and quick actions to include the Provider's own applications, bookings, conversations, notifications and safety records.
- Removed the hard-coded weekday label from the dashboard header.

### Tests added
- Dashboard activity is newest-first and excludes another Provider's activity.
- Unread-notification totals include only unread notices addressed to the active Provider persona.

## Verification status in preparation environment
- Source inspection completed for the changed selector, dashboard and tests.
- TypeScript/TSX syntax scan is to be recorded in the delivery report.
- Automated Vitest, semantic `tsc --noEmit` and production build could not be run in this environment because the ZIP's installed dependency directory is not a usable installation. Run `npm ci` in the extracted project before verification.
- Expected automated test total: **77 tests across 15 files** (75 accepted baseline + 2 new selector tests).

## Desktop verification
Run from the extracted `LOHYRA_Simulation_MVP` folder:

```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
```

## Browser acceptance still required
1. Select Provider 01 and confirm the public-profile quick action opens `/providers/p01`.
2. Select Provider 02 and confirm the public-profile quick action opens `/providers/p02`.
3. Switch to Hirer and Admin personas, open `/provider/dashboard`, and confirm Provider-specific metrics are not displayed.
4. Add unread notices for two Provider personas and confirm each dashboard counts only its own unread notices.
5. Confirm dashboard activity is ordered newest-first.
6. Confirm navigation reaches My Applications, Bookings, Conversations, Notifications and Safety Records without changing persona or creating records.
7. Confirm the dashboard's active-booking, application, unread-message and available-service counts match the active Provider's records.

## Cumulative delivery and scope
- This package is cumulative: it retains accepted Phase 1 foundation, Phase 2 public/discovery work, Phase 3 profile management and Phase 3 applications inbox.
- Root persona selector, Next.js App Router and shared browser-local simulation state remain in place.
- No database, backend, authentication, payment processing or production access controls introduced.
- Applications remain separate from bookings; no unsupported Provider-side application status transitions were added.
- Phase 3 remains IN PROGRESS. Provider booking/reschedule and review journeys, communication/safety ownership and full browser acceptance remain outstanding.
- The 125-vs-126 active Screen ID discrepancy remains unresolved pending owner authority.

# LOHYRA Phase 4 — Hirer Workspace & Requirements

**Version:** 1.0  
**Date:** 2026-12-05  
**Base:** Accepted cumulative Phases 1–3 v1.4  
**Delivery:** Combined Phases 1–4 v1.0

## 1. Objective

Complete the Hirer dashboard and requirement-management workflow within the existing LOHYRA simulation MVP. Preserve the existing Next.js application, root Provider/Hirer/Admin persona selector, shared browser-local simulation state, workbook-backed demo records, and existing booking/application lifecycle.

## 2. Implemented in this delivery

### 2.1 Hirer dashboard
- Persona-owned dashboard; non-Hirer personas receive an explicit role-selection state rather than misleading zero-value Hirer metrics.
- Persona-scoped counts for open and draft requirements, received applications, active bookings, unread messages, unread notifications, and reciprocal feedback revealed after both participants submit.
- Dashboard activity sorted newest-first with safe handling for legacy/invalid timestamps.
- Workspace navigation and quick actions connect requirements, provider discovery, creation, bookings, conversations, notifications, and reviews.
- Dashboard descriptions distinguish fictional local simulation records from real service activity.

### 2.2 Requirement creation
- Replaced the five-field minimal form with structured requirement capture:
  - title, category, specific service, description, quantity/scope;
  - locality, service mode, frequency, urgency;
  - preferred day, start/end time and schedule flexibility;
  - indicative budget, optional numeric minimum/maximum and budget unit;
  - preferred languages, typed preferences, and additional notes.
- Validates title/description lengths, required fields, numeric non-negative budget values, minimum/maximum order, availability time order, and preference completeness.
- Persists structured values into the existing `Requirement` shape; existing workbook records remain compatible.
- Requirement creation remains Hirer-only and returns an explicit failure instead of false success.
- A created requirement is marked Open in the local demo, but no Provider notification is externally delivered and no booking is created.

### 2.3 Requirement list and details
- Requirement list is scoped to the active Hirer owner; Admin has the moderator-wide read view; other personas cannot use the Hirer management list.
- Added text search across title, category, service, locality, description and requirement ID.
- Added All/Open/Draft/Closed filters and application counts.
- Draft workbook requirements retain the existing explanation that they are not available for Provider applications until reviewed and marked Ready to Match.
- Requirement details and applicant information are visible only to the owning Hirer or demo Admin. Other Hirers and Providers receive an explicit access message.
- Existing shortlist and separate booking-proposal rules remain unchanged: shortlisting is not booking; the owner creates a separate proposal; both participants must approve the same proposal version.

### 2.4 Tests added
- `requirement-workflow.test.ts`: validation, structured record creation, owner scoping, Admin view and non-owner access denial (4 tests).
- `selectors.test.ts`: Hirer activity ordering/ownership scope and unread notification ownership (2 tests).
- Expected cumulative test inventory: 18 files / 95 tests (89 accepted Phase 3 tests + 6 new Phase 4 tests). This is an expected count, not a claimed run result for this delivery.

## 3. Files changed

- `src/lib/simulation/requirement-workflow.ts` (new)
- `src/lib/simulation/requirement-workflow.test.ts` (new)
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/selectors.ts`
- `src/lib/simulation/selectors.test.ts`
- `src/components/hirer/dashboard.tsx`
- `src/components/hirer/requirements.tsx`
- `src/components/hirer/requirement-create.tsx`
- `src/components/hirer/requirement-detail.tsx`
- `docs/screen-id-traceability.json` (Phase 4 mapping notes only; runtime acceptance remains unverified)

## 4. Scope preserved

- No database, backend/API service, production authentication, or production authorization layer.
- No login/signup/password/OTP/identity verification flows.
- No Provider favourites/saved-provider feature (HIR-05 remains excluded).
- No payment processing, external communications, or real booking service.
- Root persona selector and existing simulation state model remain intact.
- Workbook seed records and their fictional/demo status are retained.
- 132 total screen IDs and the unresolved arithmetic discrepancy (132 minus 7 excluded = 125, while prior control notes cite 126 active) remain unchanged and explicitly unresolved.

## 5. Verification performed in preparation environment

| Check | Result |
|---|---|
| TypeScript/TSX syntax transpile scan | 111 files; zero syntax diagnostics |
| Strict domain type check (`types.ts` + `requirement-workflow.ts`) | Passed |
| Full `npm ci` | Not completed; installation attempt timed out in preparation environment |
| Vitest | Not run in preparation environment; dependencies unavailable |
| Full `npx tsc --noEmit` | Not run in preparation environment |
| `npm run build` | Not run in preparation environment |
| ZIP integrity / source manifest | See delivery report and manifest |

## 6. Desktop verification required

From `LOHYRA_Simulation_MVP` run:

```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
```

Expected Vitest result: **18 test files passed, 95 tests passed**.

### Browser acceptance checklist

1. Select Hirer 01. Dashboard shows only Hirer 01-owned requirements, applications, bookings, unread messages and notices.
2. Select Hirer 02. Confirm Hirer 01 data does not appear in dashboard/list/detail.
3. Select Provider or Admin and open `/hirer/dashboard`; confirm a role-selection message appears instead of Hirer metrics. Admin may use the requirement moderator list/detail read view.
4. Create a requirement with structured service, schedule, budget range, languages and preferences. Confirm the detail page retains each field.
5. Try a minimum budget above maximum; confirm validation blocks submission and no record is created.
6. Try an end time equal to or earlier than start; confirm validation blocks submission and no record is created.
7. Search and filter the requirement list; confirm counts and results update correctly.
8. Confirm Draft workbook requirements remain marked Draft and cannot receive applications through the existing Provider submission validation.
9. As another Hirer or Provider, open a different Hirer's requirement URL; confirm applicant information is not shown.
10. As the owning Hirer, shortlist an eligible application. Confirm shortlisting alone does not create a booking; a separate proposal is still required.
11. Confirm dashboard activity is newest-first and unread-notification counts belong only to the active Hirer.

## 7. Phase 4 disposition

**Implementation delivered; automated and browser acceptance pending.** Do not mark Phase 4 accepted until the user's desktop test output and browser checklist are reviewed. The phase is limited to the Hirer workspace and requirement-management scope; later phases remain separate.

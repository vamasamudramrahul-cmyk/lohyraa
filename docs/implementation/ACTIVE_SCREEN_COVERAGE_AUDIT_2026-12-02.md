# LOHYRA — Active Screen Coverage Audit

**Date:** 2 December 2026  
**Working source:** `LOHYRA_Simulation_MVP_v1.1.1_Integrated`

## 1. Register reconciliation

- Screen IDs in traceability JSON: **132**
- Excluded IDs: **7** (AUTH-01–AUTH-06 and HIR-05)
- Active by arithmetic: **125**
- Earlier control note: **126 active**; discrepancy remains **one ID** and requires project-owner resolution.
- Existing traceability status counts (not acceptance results): `{'implemented': 51, 'partially implemented': 43, 'excluded': 7, 'placeholder': 31}`.

The audit does not rewrite source statuses or treat route existence as proof of acceptance. HIR-05 remains excluded; authentication screens remain excluded.

## 2. Current App Router coverage

Filesystem inspection found **49** `page.tsx` routes. Current route files directly rendering `DemoModule`: **3**.

| Route | Page file | Imported source | Evidence classification |
|---|---|---|---|
| `/about` | `src/app/about/page.tsx` | `@/components/shared/demo-module` | Approval-blocked placeholder |
| `/admin` | `src/app/admin/page.tsx` | `react, @/lib/simulation/seed, @/lib/simulation/store, @/components/simulation/shell, @/lib/simulation/types` | Dedicated route component |
| `/bookings/[bookingId]` | `src/app/bookings/[bookingId]/page.tsx` | `@/components/booking/workspace` | Dedicated route component |
| `/communications/application` | `src/app/communications/application/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/communications/attachments` | `src/app/communications/attachments/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/communications/booking` | `src/app/communications/booking/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/communications/controls` | `src/app/communications/controls/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/communications` | `src/app/communications/page.tsx` | `@/components/simulation/conversations` | Dedicated route component |
| `/demo` | `src/app/demo/page.tsx` | `@/components/demo/demo-entry` | Dedicated route component |
| `/explore` | `src/app/explore/page.tsx` | `@/components/marketplace/discovery-page` | Dedicated route component |
| `/help` | `src/app/help/page.tsx` | `@/components/shared/demo-module` | Approval-blocked placeholder |
| `/hirer/bookings` | `src/app/hirer/bookings/page.tsx` | `@/components/booking/workspace` | Dedicated route component |
| `/hirer/compare` | `src/app/hirer/compare/page.tsx` | `@/components/hirer/provider-comparison` | Dedicated route component |
| `/hirer/conversations` | `src/app/hirer/conversations/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/hirer/dashboard` | `src/app/hirer/dashboard/page.tsx` | `@/components/hirer/dashboard` | Dedicated route component |
| `/hirer` | `src/app/hirer/page.tsx` | `@/components/demo/role-landing` | Dedicated route component |
| `/hirer/provider-details` | `src/app/hirer/provider-details/page.tsx` | `@/components/hirer/provider-details` | Dedicated route component |
| `/hirer/requirements/[requirementId]` | `src/app/hirer/requirements/[requirementId]/page.tsx` | `@/components/hirer/requirement-detail` | Dedicated route component |
| `/hirer/requirements/new` | `src/app/hirer/requirements/new/page.tsx` | `@/components/hirer/requirement-create` | Dedicated route component |
| `/hirer/requirements` | `src/app/hirer/requirements/page.tsx` | `@/components/hirer/requirements` | Dedicated route component |
| `/hirer/reschedule` | `src/app/hirer/reschedule/page.tsx` | `@/components/booking/workspace` | Shared workflow / consolidated route |
| `/hirer/reviews` | `src/app/hirer/reviews/page.tsx` | `@/components/reviews/review-workspace` | Shared workflow / consolidated route |
| `/how-it-works` | `src/app/how-it-works/page.tsx` | `(local page implementation)` | Dedicated route component |
| `/investor` | `src/app/investor/page.tsx` | `@/lib/simulation/store` | Dedicated route component |
| `/notifications` | `src/app/notifications/page.tsx` | `@/components/simulation/notifications` | Dedicated route component |
| `` | `src/app/page.tsx` | `@/components/demo/demo-entry` | Dedicated route component |
| `/provider/applications` | `src/app/provider/applications/page.tsx` | `@/components/provider/requests` | Dedicated route component |
| `/provider/bookings` | `src/app/provider/bookings/page.tsx` | `@/components/booking/workspace` | Dedicated route component |
| `/provider/conversations` | `src/app/provider/conversations/page.tsx` | `@/components/simulation/conversations` | Shared workflow / consolidated route |
| `/provider/dashboard` | `src/app/provider/dashboard/page.tsx` | `@/components/provider/dashboard` | Dedicated route component |
| `/provider` | `src/app/provider/page.tsx` | `@/components/demo/role-landing` | Dedicated route component |
| `/provider/profile` | `src/app/provider/profile/page.tsx` | `@/components/provider/profile-management` | Dedicated route component |
| `/provider/requests` | `src/app/provider/requests/page.tsx` | `@/components/provider/requests` | Dedicated route component |
| `/provider/reschedule` | `src/app/provider/reschedule/page.tsx` | `@/components/booking/workspace` | Shared workflow / consolidated route |
| `/provider/reviews` | `src/app/provider/reviews/page.tsx` | `@/components/reviews/review-workspace` | Shared workflow / consolidated route |
| `/provider/safety` | `src/app/provider/safety/page.tsx` | `next/link, @/components/simulation/safety` | Shared workflow / consolidated route |
| `/providers/[providerId]` | `src/app/providers/[providerId]/page.tsx` | `@/components/provider/public-profile` | Dedicated route component |
| `/safety-trust` | `src/app/safety-trust/page.tsx` | `@/components/shared/demo-module` | Approval-blocked placeholder |
| `/safety/case` | `src/app/safety/case/page.tsx` | `next/link, @/lib/simulation/store, @/components/simulation/shell` | Dedicated route component |
| `/safety/checkins` | `src/app/safety/checkins/page.tsx` | `@/components/simulation/safety` | Dedicated route component |
| `/safety/contacts` | `src/app/safety/contacts/page.tsx` | `@/components/simulation/safety` | Dedicated route component |
| `/safety/guidelines` | `src/app/safety/guidelines/page.tsx` | `@/components/simulation/safety-information` | Shared workflow / consolidated route |
| `/safety/history` | `src/app/safety/history/page.tsx` | `@/components/simulation/safety` | Dedicated route component |
| `/safety/incidents` | `src/app/safety/incidents/page.tsx` | `@/components/simulation/safety` | Dedicated route component |
| `/safety` | `src/app/safety/page.tsx` | `@/components/simulation/safety-centre` | Shared workflow / consolidated route |
| `/safety/report` | `src/app/safety/report/page.tsx` | `@/components/simulation/safety` | Dedicated route component |
| `/safety/restrictions` | `src/app/safety/restrictions/page.tsx` | `@/components/simulation/safety-information` | Shared workflow / consolidated route |
| `/safety/sos` | `src/app/safety/sos/page.tsx` | `@/components/simulation/safety-information` | Shared workflow / consolidated route |
| `/workspace` | `src/app/workspace/page.tsx` | `@/components/simulation/hub` | Dedicated route component |

## 3. Remaining generic public placeholders

- `/about` — `src/app/about/page.tsx`
- `/help` — `src/app/help/page.tsx`
- `/safety-trust` — `src/app/safety-trust/page.tsx`

These three routes remain approval/content-dependent: `/about`, `/help`, and `/safety-trust`. Do not invent copy, support form behaviour, or safety capabilities.

## 4. Shared-route consolidation

The following routes reuse shared workflow components rather than maintaining independent copies: communication subroutes use the conversations foundation; Provider/Hirer reschedule routes use the booking workspace; Provider/Hirer review routes use the review workspace; safety subroutes reuse the safety or safety-information components. This is consolidation evidence, not proof that every individual source Screen ID has passed acceptance.

## 5. Priority findings

1. **Resolve active-ID arithmetic:** the source register yields 125 active IDs, while earlier control notes state 126. No ID is added or reclassified without authoritative owner direction.
2. **Resolve PUB-02 route ownership:** `/explore` is currently provider discovery; do not repurpose it or invent a new route until the route decision is confirmed.
3. **Recover Investor section titles:** the source traceability file does not provide the individual titles for INV-01–INV-10; do not fabricate them.
4. **Preserve approval gates:** About, Safety & Trust, and Help remain blocked from substantive page implementation.
5. **Use shared components:** continue closing approved gaps by extending the existing shared state and workflows, not by adding duplicate route-specific systems.
6. **Do not add optional payment dashboard summaries:** participant-reported payment details remain booking-level only.

## 6. Verification status

- Route inventory and placeholder scan: completed by filesystem/source inspection.
- Register arithmetic: completed; owner decision outstanding.
- Build, project-wide type-check, Vitest and desktop browser QA: not certified in this audit.
- No application code or business rules changed in this audit.

## 7. Next work order

Proceed with a Screen-ID-to-workflow acceptance pass using the approved functional specifications, then implement only approved, genuinely missing workflows. Do not infer acceptance from the 49 route files or the historical JSON status labels.

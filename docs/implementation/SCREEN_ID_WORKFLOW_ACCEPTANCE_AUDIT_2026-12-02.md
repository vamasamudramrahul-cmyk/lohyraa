# LOHYRA — Screen-ID-to-Workflow Acceptance Audit

**Date:** 2 December 2026  
**Baseline:** `LOHYRA_Simulation_MVP_v1.1.1_Integrated`  
**Purpose:** Compare the current Screen-ID traceability assertions with checked-in route/component evidence and the latest implementation reports. This is an acceptance-gap audit, not a blanket approval of screens.

## 1. Register baseline

| Measure | Current evidence |
|---|---:|
| Registered Screen IDs | 132 |
| Explicitly excluded | 7 (AUTH-01–AUTH-06, HIR-05) |
| Active by arithmetic | 125 |
| Earlier control-note active count | 126 |
| Status labels in traceability JSON | 51 implemented; 43 partially implemented; 31 placeholder; 7 excluded |
| App Router page files | 49 |
| Routes directly rendering generic `DemoModule` | 3 |

The 125/126 discrepancy remains an owner decision. This audit does not add, remove or reclassify an ID.

## 2. Current route-level evidence

The latest source scan finds only these three routes directly rendering `DemoModule`:

- `/about` — approval-dependent public content.
- `/help` — FAQ/support content and form decisions remain unresolved.
- `/safety-trust` — public safety/trust content and visual approval remain unresolved.

Earlier route inventories listed 20 generic placeholders. That inventory is stale relative to the current checked-in source: communication, comparison, provider details, reschedule, reviews, provider safety, and internal safety routes no longer directly render `DemoModule`. Their current source must be evaluated as shared workflows; route existence alone is not acceptance.

## 3. Screen-ID acceptance findings

### A. Excluded — do not implement

- AUTH-01–AUTH-06: excluded under the simulation-only MVP scope.
- HIR-05: favourites explicitly excluded.

### B. Approval-blocked public screens

- PUB-05 `/about`: content/design approval pending.
- PUB-07 `/safety-trust`: content/design approval pending.
- PUB-08 `/help`: FAQ, support fields, validation and success content unresolved.

PUB-02 route ownership is unresolved. Keep `/explore` assigned to the existing discovery implementation; do not repurpose it or invent a second route pending owner confirmation.

### C. Implemented route foundations with known acceptance gaps

The JSON currently labels these IDs `implemented`, while their own notes explicitly state missing functionality or a placeholder. These statuses should not be treated as acceptance evidence:

| Screen ID | Traceability note | Acceptance interpretation |
|---|---|---|
| PRO-04 | Category-specific professional details not yet implemented | Partial / gap; no category-specific editor evidence. |
| PRO-10 | Portfolio placeholder; moderation integration pending | Partial / gap; placeholder is not a completed portfolio workflow. |
| PRO-15 | Not mapped separately; grouped responsibility | Mapping unresolved; needs source-level acceptance criteria. |
| PRO-16 | Account settings not implemented | Not implemented in current batch; retain only if required by approved MVP scope. |
| PD-07 | Earnings/payment summary not implemented | Do not add optional dashboard summary; no wallet/payment processing. |
| PD-08 | Sample activity only; live notification API pending | Simulation-only activity may be in scope; no live delivery claim. |
| PD-09 | Settings not implemented | Profile management is not equivalent to dashboard settings. |
| HD-06 | Messaging summary placeholder; communication API pending | Shared local messaging exists, but do not claim a live API. |
| HD-07 | Sample activity only; notification API pending | Simulation-only activity may be in scope; no live delivery claim. |
| HD-08 | Hirer settings not implemented | Not implemented in current batch; do not invent settings controls. |

These are evidence contradictions in the traceability source, not authorization to expand scope. PD-07 is explicitly not a requested next feature.

### D. Admin consolidated responsibilities

ADM-02–ADM-20 are represented through one `/admin` control centre. The Admin consolidation report identifies working local-demo/read-only areas and explicit unavailable states. This is a deliberate consolidation, not 19 separate routes. The following remain unavailable by design where no approved data model exists: verification submissions, structured review records, restriction/enforcement records, appeals, announcement composer, category/locality editors, and role/permission editor. ADM-01 remains informational only; production login/access control is excluded.

Acceptance should be assessed against each ADM responsibility's stated disposition, not by counting route files. No production security, verification or enforcement is claimed.

### E. Investor sections

The traceability JSON still labels INV-01–INV-10 as `placeholder` and does not populate individual source titles. The later Investor implementation report says ten explicit section IDs are present in `/investor`. This is a source-register synchronization gap. Do not invent missing titles. Confirm the ten section IDs in the page source before promoting their traceability status.

## 4. Cross-module workflow acceptance order

Prioritise only approved in-scope behaviour, in this order:

1. **Provider profile → discovery → provider details:** verify service/category/visibility changes propagate to discovery and the hirer details view, including hidden/unavailable filtering.
2. **Hirer requirement → provider application → conversation → selection:** verify the same requirement/application IDs flow across both personas; selection remains shortlist-only unless the approved spec authorizes a later booking step.
3. **Discovery → direct booking → mutual proposal approval → booking detail:** verify booking creation is reachable from the approved discovery action and that both parties approve the same latest proposal version.
4. **Booking → reschedule/cancellation → activity/notifications:** verify shared booking state and participant notification recipients remain consistent.
5. **Booking → completion → issue case → Admin case view:** verify lifecycle gating and participant/Admin visibility.
6. **Application/booking conversation → attachments/reporting → Admin moderation:** verify ownership scoping, local attachment constraints, and report visibility.
7. **Safety records → safety history/case tracking → Admin:** verify user-owned record visibility and Admin review annotations without claiming real-world escalation.
8. **Reviews → blind reveal → report → Admin moderation:** verify only completed bookings qualify, blind visibility is preserved, and moderation does not auto-publish.

Payment entries remain booking-level participant reports. No Provider/Hirer dashboard payment summaries are required or recommended.

## 5. Acceptance evidence required per Screen ID

A Screen ID can be marked accepted only when all applicable evidence exists:

- Approved source requirement/title and scope.
- Exact route or documented shared component/subview mapping.
- Implemented user-visible controls and state transitions for the approved behaviour.
- Correct participant scoping and shared-state propagation where applicable.
- Empty, unavailable and boundary states that do not imply unsupported capability.
- Focused tests for meaningful state transitions, where the project test harness supports them.
- Desktop browser verification of navigation and primary interactions.

A route, static card, navigation link, placeholder, or historical JSON status alone is insufficient.

## 6. Decisions deliberately not made

- No resolution of the 125/126 active-ID discrepancy.
- No PUB-02 route reassignment.
- No invented titles for PRO or Investor IDs where the source register omits them.
- No implementation of authentication, favourites, payment dashboard summaries, production verification, enforcement, appeals, live messaging delivery, or emergency dispatch.
- No approval-blocked About, Safety & Trust, or Help content added.

## 7. Verification limits

- 132 traceability entries parsed.
- 49 App Router page files found.
- Current `DemoModule` route scan: 3 routes.
- `next`, `tsc`, and `vitest` executables are absent from `node_modules/.bin`; full build, project-wide type-check, test execution and browser QA are not certified.

## 8. Next work order

Start with workflow 1 (Provider profile → discovery → provider details) and test propagation using the existing shared simulation state. Fix only demonstrated defects; do not add new dashboard summaries or alter scope.

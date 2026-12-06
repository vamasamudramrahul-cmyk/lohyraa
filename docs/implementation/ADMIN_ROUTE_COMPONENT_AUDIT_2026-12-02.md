# LOHYRA Admin Route & Component Audit — 2026-12-02

## Scope and method
Audited the existing `/admin` route, shared simulation shell, simulation types/store/seed, all App Router routes, screen-ID traceability, and the approved Admin responsibilities in `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0(2).docx` (UIUX-HANDOFF-002 V1.0). This is an evidence audit only; no application code, state shape, seed data, route behavior, or runtime behavior was changed.

## Governing constraints and blockers
- Preserve the existing single Admin demo entry and `/admin` route. Do not create a second Admin entry.
- AUTH-04 / ADM-01 responsibility boundary remains unresolved in the engineering assessment. ADM-01 is therefore blocked; no new login, password, authentication, or production access-control system is authorized.
- The application is a simulation-only MVP using fictional records, one shared `SimulationProvider`, browser localStorage and in-memory fallback. No database/backend/API or real operational controls.
- The consolidated handoff describes a separate protected Admin area and permission-controlled navigation, but also states backend/server permission enforcement is mandatory. The current client-only app cannot establish production-grade authorization. Any Admin interactions here must remain explicitly simulated and must not imply real account/security enforcement.
- Admin scope is operational moderation and control only. No advanced analytics, revenue dashboards, or bulk exports.
- Do not introduce unsupported moderation outcomes, appeal thresholds, exact permission matrices, notification trigger rules, case status enums, or platform configuration options.

## Current implementation evidence

### Route and shell
- Only `src/app/admin/page.tsx` represents the Admin route. It renders `SimulationShell` with the title `Admin moderation demonstration`.
- The page displays `state.moderation` as a list of strings and offers two actions: remove a string as “Dismiss demo case” or append `· Reviewed` as “Mark reviewed”.
- `SimulationShell` displays the active persona name and links to persona switching and the demo hub. It does not enforce an Admin role or deny non-admin personas.
- No dedicated Admin dashboard, subroutes, tabs, queue/detail components, permission checks, or audit-event view were found in the current route/component tree.

### Shared state and seed
- `SimulationState` contains only `moderation: string[]`; it has no typed users, verification submissions/decisions, profile moderation records, category/listing review records, requirement/application/booking oversight records, communication reports, complaint/dispute cases, incidents, review moderation, announcements, locality configuration, restrictions, appeals, Admin roles/permissions, audit events, or platform settings.
- Seed moderation strings are `Profile photo review · Demo Provider 04` and `Reported listing · Tailoring service · Demo case`.
- `update()` accepts arbitrary shared-state changes; the Admin route performs no role check before changing `moderation`.
- The generic moderation strings do not provide source IDs, reporter/subject relationships, evidence references, statuses, decision reasons, actor/time metadata, or immutable history.
- Existing safety, communications, booking, user/persona and notification state remains in their own existing structures; the Admin route does not connect to those workflows as an authorized review surface.

## Screen-by-screen findings

| ID | Approved screen title | Existing route / representation | Audit result | Evidence and gaps |
|---|---|---|---|---|
| ADM-01 | Admin Login & Access Control | Existing Admin persona selection and `/admin` route | Blocked | AUTH-04/ADM-01 responsibility split unresolved. Preserve the existing demo entry; do not add a second Admin entry or production authentication/access control. |
| ADM-02 | Admin Dashboard Overview | `/admin` — generic `SimulationShell` and moderation list | Partial shell only | No approved dashboard summaries, operational queue counts, activity overview or role-aware navigation. |
| ADM-03 | User Management | `/admin` — no dedicated view | Missing | No user list/search/filter, account detail, status/action history or permission-controlled management. Persona seed records are not a user-management workflow. |
| ADM-04 | Provider Verification Management | `/admin` — no dedicated view | Missing | No verification queue, submission detail, decision/reason, resubmission or decision history. Verification must remain simulated; no real identity documents. |
| ADM-05 | Profile & Portfolio Moderation | `/admin` — generic moderation strings only | Minimal placeholder data | Seed contains a profile-photo review label, but no queue/detail/preview, approve/reject/change-request action, reason or review history. Unpublished content must remain non-public. |
| ADM-06 | Service Category & Listing Management | `/admin` — no dedicated view | Missing | No fixed-four-category management/listing moderation or category service-field configuration. Do not add categories without approval. |
| ADM-07 | Requirement Management | `/admin` — no dedicated view | Missing | No requirement oversight list/detail/status or locality/category context. Existing hirer-owned requirements are not exposed as an Admin review workflow. |
| ADM-08 | Application Management | `/admin` — no dedicated view | Missing | No application oversight view or permitted lifecycle actions. Preserve participant view boundaries. |
| ADM-09 | Booking Management | `/admin` — no dedicated view | Missing | No booking oversight detail, proposal-version context, lifecycle timeline or permitted administrative action surface. Preserve booking business rules and history. |
| ADM-10 | Communication & Message Moderation | `/admin` — no dedicated view | Missing | No reported-content queue, message/conversation/attachment evidence references, moderation status or evidence-preservation workflow. Communications remain private to participants except authorized moderation. |
| ADM-11 | Complaints, Disputes & Safety Case Management | `/admin` — generic moderation strings only | Missing | No case queue/detail, priority/status, evidence, party responses, assignment/investigation/resolution, or appeal link. Must reuse the same case system as SAFE-04/07/08 and BOOK-10, not create a parallel case system. Unified status enum requires confirmation. |
| ADM-12 | Safety Incident Management | `/admin` — no dedicated view | Missing | No incident queue, priority/evidence, investigation notes or updates. Must align with SAFE-05/06/07; SOS remains simulated only. |
| ADM-13 | Review & Rating Moderation | `/admin` — no dedicated view | Missing | No review queue or approve/hide/reject workflow, moderation reason or publication state. Individual feedback remains blind between participants; Admin visibility follows approved rules. |
| ADM-14 | Notification & Announcement Management | `/admin` — no dedicated view | Missing | No templates/categories/priority/recipient-scope editor or draft/scheduled/published/retired lifecycle. Notification template triggers remain pending in source. |
| ADM-15 | Locality Management | `/admin` — no dedicated view | Missing | No locality master or active/inactive management. Do not expand beyond Kukatpally and approved nearby localities. |
| ADM-16 | Account Restrictions & Suspension Management | `/admin` — no dedicated view | Missing | No warning/restriction/suspension record, reason, effective state, affected-user notice or history. High-impact actions require confirmation and audit. |
| ADM-17 | Appeals Management | `/admin` — no dedicated view | Missing | No appeal queue, linked decision/case, user statement, rationale or outcome. Permission model and self-review restrictions need clarification before implementing decision authority. |
| ADM-18 | Admin Roles & Permissions | `/admin` — no dedicated view | Missing / policy blocked | No Admin-user list or role/permission matrix. Exact permission matrix is unresolved; do not invent roles or grant/revoke capabilities. |
| ADM-19 | Admin Audit Log | `/admin` — no dedicated view | Missing | No append-only actor/action/target/time audit events. Existing `moderation` string edits are not an audit log and can erase/overwrite context. |
| ADM-20 | Admin Settings & Platform Configuration | `/admin` — no dedicated view | Missing / scope constrained | No grouped operational settings. Only approved configuration is eligible; exact settings and permissions are not fully specified. No production platform configuration or unapproved scope expansion. |

## Cross-module dependencies
- ADM-04/05 depend on provider profile, portfolio and simulated verification workflows (PRO group and PD-06).
- ADM-06 depends on the fixed four-category catalogue and provider service management (PD-05/PUB-02).
- ADM-07/08/09 depend on existing requirement/application/booking records and their participant-facing workflows.
- ADM-10 depends on COM-01–COM-05 and SAFE-04/07; evidence must remain access-controlled.
- ADM-11/12 must connect to the same safety/complaint/dispute case records used by SAFE-04–SAFE-08 and BOOK-10.
- ADM-13 depends on completed-booking reviews (PRO-25/HIR-16); do not reveal one participant's blind feedback to the other.
- ADM-14 must reuse the existing recipient-scoped in-app notification model and retain protected critical alerts.
- ADM-15 must preserve approved locality scope.
- ADM-16/17 must align with SAFE-10 and appeals/case history.
- ADM-19 must capture authorized Admin actions as append-only records and align with booking/safety history.
- ADM-18/20 remain constrained by unresolved permission and configuration detail.

## Priority gaps and safe implementation sequence
1. Resolve the AUTH-04/ADM-01 boundary through CHAT 00 while preserving the current Admin selector and `/admin` route.
2. Define the simulation-only Admin permission model and explicit denial behavior; do not describe client-side checks as production security.
3. Build typed, shared moderation/case/audit records only after cross-module ownership and status semantics are confirmed. Reuse the existing SimulationProvider and localStorage; do not create parallel stores or duplicate case systems.
4. Prioritize operational oversight workflows tied to already existing data: ADM-02/03, ADM-04/05, ADM-07/08/09, then communication/safety cases ADM-10/11/12.
5. Add the remaining approved operational surfaces (ADM-06, ADM-13–17) only with the specified linked records, confirmation, reasons and audit history.
6. Keep ADM-18 and ADM-20 blocked from invented permission matrices/settings; ADM-19 depends on the shared append-only audit event model.

## Verification limits
- Static source inspection completed; no Admin workflow was exercised in a browser.
- No application code, state, routes, seed data or behavior was changed by this audit.
- Build/test execution remains unverified because the working environment lacks the previously checked Next.js and Vitest executables.

## Files inspected
- `src/app/admin/page.tsx`
- `src/components/simulation/shell.tsx`
- `src/lib/simulation/types.ts`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/seed.ts`
- `src/app/**/page.tsx` route inventory
- `docs/screen-id-traceability.json`
- `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0(2).docx` (UIUX-HANDOFF-002 V1.0)
- `LOHYRA_v1.3.0_Engineering_Assessment(4).docx`

# LOHYRA — Complete Prototype Functionality Upgrade Plan

**Plan version:** 1.0  
**Prepared:** 4 December 2026  
**Baseline:** `LOHYRA_Simulation_MVP_v1.1.1_Combined_Provider_and_Hirer_Workbooks_2026-12-02(3).zip`  
**Scope:** Existing LOHYRA simulation prototype; all 49 application routes and all 132 registered screen IDs  
**Status:** Proposed execution plan; not an implementation-completion claim

---

## 1. Mission and definition of completion

Upgrade the existing LOHYRA prototype until every in-scope route and screen representation works correctly, is integrated with the shared simulation state, communicates the approved simulation-only limitations, and passes route-specific and end-to-end acceptance tests.

This is an incremental upgrade of the existing application. It is not a rebuild, redesign from scratch, backend conversion, or production launch project.

**100% completion means:**

- All 49 existing routes have a defined purpose, correct navigation, functional content and route-level acceptance tests.
- All 132 registered screen IDs are accounted for and mapped to a route, shared page, tab, modal, drawer or other approved representation.
- Every in-scope interaction has a real state transition or a clearly explained disabled/informational state.
- Provider, Hirer and simulated Admin journeys work from beginning to end without broken links, false success, stale state, ownership leakage or contradictory statuses.
- Forms have appropriate validation, error, empty, loading/saving and success states.
- Seed data, workbook structures and application data types remain consistent where the product scope requires them.
- Automated tests, TypeScript checks, production build and browser acceptance tests pass.
- No feature is called complete solely because its route renders or its component exists.

The completion target is **100% of approved in-scope functionality**, not 100% of every conceivable marketplace feature. Explicitly excluded capabilities remain excluded.

## 2. Authority and architectural constraints

The ZIP's `docs/SIMULATION_MVP_SCOPE.md` and `docs/CHAT03_CHAT04_SIMULATION_IMPLEMENTATION_PLAN.md` state the controlling simulation-only constraints:

- Preserve the existing Provider / Hirer / Admin persona selector. It is a fictional demo persona chooser, not authentication.
- Keep the existing Next.js App Router, React and TypeScript application.
- Keep shared browser-managed simulation state and the current seed-data model.
- Use browser `localStorage` as demo persistence, with seed fallback and reset capability.
- Do not add PostgreSQL, a database, migrations, RLS, database roles, backend APIs or database integration.
- Do not add real login, OTP, identity verification or background checks.
- Do not add payment gateway, wallet, escrow, payout or payment verification.
- Do not add real-time messaging or external email/SMS/push delivery.
- Do not add emergency dispatch, live tracking or guaranteed safety response.
- Clearly label fictional records and simulated actions. Never imply that a real booking, payment, verification, message delivery or emergency response occurred.

The shared store, domain helpers and current working components are to be extended—not duplicated. No new state framework or parallel workflow engine is to be introduced.

## 3. Baseline audit

The supplied ZIP contains 49 `page.tsx` route files, 132 entries in `docs/screen-id-traceability.json`, and 9 test files. The traceability register currently records:

| Current register status | Count | Treatment |
|---|---:|---|
| Implemented | 63 | Verify source, route integration and runtime acceptance; do not assume complete |
| Partially implemented | 54 | Identify and close each documented gap |
| Placeholder | 8 | Confirm whether in scope; implement or document approved exclusion |
| Excluded | 7 | Preserve exclusion and verify no accidental navigation/dependency |
| Blocked by owner approval | 3 | Prepare evidence and seek the appropriate decision |
| Blocked by route decision | 1 | Resolve route ownership before implementation |
| Mapping unresolved | 1 | Trace to the approved design/source and map explicitly |

The counts above sum to 137 because acceptance dispositions include additional blocked categories overlapping with implementation-status categories; the authoritative register contains 132 records. The implementation must calculate and report counts from unique screen IDs, not add status buckets blindly.

Known source-inspection findings to address:

- `/about`, `/help` and `/safety-trust` render an informational `DemoModule` placeholder.
- Admin has navigation sections whose structured workflows are not implemented, including account restrictions, appeals, permission editing/production access control and platform-wide settings.
- Hirer requirement creation captures only title, category, description, locality and free-text budget, while the seeded data/workbook contains richer structured fields.
- `createRequirement` can reject a non-Hirer persona while the form still displays success. Success must depend on a confirmed state mutation.
- Critical booking checks are substantially enforced in the booking UI; important transitions should be centralized in guarded domain functions so alternate entry points cannot bypass them.
- The browser store is local-only; storage failures and browser/device limitations must be communicated accurately.
- Existing source inspection did not complete dependency-backed tests, TypeScript validation, production build or browser E2E. These are outstanding verification tasks, not passed checks.

## 4. Delivery phases and gates

### Phase 0 — Baseline lock, source audit and route contract

**Purpose:** Establish the exact existing behaviour before changing it.

Work:
1. Preserve a clean baseline copy and verify the source manifest.
2. Install dependencies using the committed lockfile; record Node/npm versions and installation result.
3. Run the current test suite, TypeScript check and production build before edits. Capture failures as baseline defects.
4. Inspect every route page, shared component, store action, domain helper and test that the route uses.
5. Reconcile all 49 routes with the 132 screen IDs and approved design handoffs.
6. Create a route register with: route, owner/persona, purpose, current component, linked screen IDs, current state, gap, dependency, acceptance criteria, test reference and status.
7. Identify broken links, duplicate route representations, unreachable routes and navigation mismatches.
8. Confirm all existing seed data and workbook JSON are preserved.

**Gate 0:** Baseline is reproducible; all routes and screen IDs have traceable ownership; no implementation begins against an unknown source-of-truth conflict.

### Phase 1 — Shared foundation and interaction reliability

**Purpose:** Fix issues that affect multiple routes before adding individual features.

Work:
- Audit the root layout, `SimulationProvider`, shared shell, navigation, persona selection, route guards and reset flow.
- Make every state-changing action return an explicit result (`success`, `failure` and reason) or use an equivalent reliable contract.
- Ensure success messages only appear after successful state changes. Fix PF-02 false-success behaviour.
- Centralize critical domain transitions and participant/owner checks in domain functions, rather than relying only on component-level checks.
- Standardize validation, confirmation, error, empty, disabled, saving and success states.
- Ensure localStorage read/write errors do not produce misleading claims of persistence. Preserve safe in-memory operation and explain limitations.
- Verify reset-to-seed, schema migration and persona switching without cross-persona data leakage.
- Verify responsive layout, keyboard access, labels, focus visibility and accessible dialogs/forms.

**Gate 1:** Shared state and interaction contracts are stable; no known false-success or ownership-isolation defect remains.

### Phase 2 — Public entry, discovery and information routes

**Routes:** `/`, `/demo`, `/workspace`, `/explore`, `/providers/[providerId]`, `/about`, `/how-it-works`, `/help`, `/safety-trust`, `/investor`.

Work:
- Preserve the root persona selector and its current behaviour.
- Verify demo entry and workspace role landing/navigation.
- Complete discovery search, filters, sorting, result states, provider card actions and profile navigation.
- Ensure provider IDs resolve to the correct seeded or locally edited profile; handle unknown IDs cleanly.
- Replace the three `DemoModule` placeholders with purposeful informational content using approved source material and clear demo boundaries. If an approved content source is absent, keep factual claims conservative and record the missing source rather than inventing platform policies or contact channels.
- Ensure How It Works accurately reflects the actual implemented flow.
- Ensure investor overview metrics and claims are derived from the fictional simulation dataset and clearly labelled illustrative.

**Gate 2:** Public and entry routes are navigable, truthful and usable; search results and profile links resolve correctly.

### Phase 3 — Provider workspace and profile management

**Routes:** `/provider`, `/provider/dashboard`, `/provider/profile`, `/provider/requests`, `/provider/applications`, `/provider/bookings`, `/provider/reschedule`, `/provider/reviews`, `/provider/conversations`, `/provider/safety`.

Work:
- Verify role landing and dashboard summaries against actual shared state.
- Complete profile editing for all approved Provider fields, including services, locations, availability, skills, portfolio, languages and profile visibility as supported by approved workbook/design sources.
- Ensure save/cancel/reset behaviour, validation and profile preview are consistent.
- Replace portfolio placeholder behaviour with a functional local demo management flow, including safe add/edit/remove and explicit fictional/demo media treatment. Do not imply real media moderation or verification.
- Align service management and pricing fields with the Provider workbook; do not invent new pricing rules.
- Make request/application inbox filters and statuses consistent with the domain model.
- Ensure application submission, withdrawal or other actions exist only where approved by current rules.
- Verify booking and reschedule pages use the shared booking workspace and identical state.
- Verify reviews are only available under approved completion conditions.
- Ensure provider conversation and safety routes show only the active persona's relevant records.

**Gate 3:** A Provider can manage their demo profile, discover eligible requirements, apply, manage bookings and view related communication/reviews without inconsistent state.

### Phase 4 — Hirer workspace and requirement lifecycle

**Routes:** `/hirer`, `/hirer/dashboard`, `/hirer/requirements`, `/hirer/requirements/new`, `/hirer/requirements/[requirementId]`, `/hirer/provider-details`, `/hirer/compare`, `/hirer/bookings`, `/hirer/reschedule`, `/hirer/reviews`, `/hirer/conversations`.

Work:
- Verify role landing, dashboard metrics and navigation.
- Extend requirement creation to the approved structured Hirer data fields. Use the Hirer workbook and approved screen handoffs to determine field names and options.
- Align budget bounds, service timing/availability, preferences, languages, service mode, urgency and other approved fields with the existing data model. Do not make optional workbook fields mandatory unless the source specifies it.
- Correct the false-success defect: wrong persona, invalid form, or failed store update must never show success.
- Implement edit/close/reopen behaviour only where the approved model supports it; do not add unapproved lifecycle statuses.
- Verify requirement list/detail, provider applications, provider detail and comparison use the same source records.
- Ensure comparison is accurate, stable and handles missing data without inventing ratings or credentials.
- Verify Hirer booking, reschedule, review and conversation routes use the shared domain state.

**Gate 4:** A Hirer can create a valid structured requirement, review suitable Providers, compare, shortlist/select under existing rules and proceed to a separate booking proposal.

### Phase 5 — Applications, bookings and full marketplace lifecycle

**Routes:** `/bookings/[bookingId]`, `/provider/requests`, `/provider/applications`, `/hirer/requirements/[requirementId]`, `/hirer/bookings`, `/provider/bookings`, `/provider/reschedule`, `/hirer/reschedule`.

Work:
- Verify an application is an expression of interest and never a confirmed booking.
- Verify only the owning Hirer can create the linked booking proposal from an eligible shortlisted application, consistent with existing domain rules.
- Verify direct booking requests where already supported.
- Centralize and test proposal ownership, participant identity, status transitions, duplicate prevention and invalid transition rejection.
- Preserve the mutual approval rule: a booking becomes confirmed only when both participants approve the same current proposal version.
- Verify rescheduling creates a new proposal version and resets both approvals; retain the previously confirmed proposal while a change is pending as the existing implementation specifies.
- Verify cancellation, completion declaration, Hirer completion confirmation, issue escalation and reviews follow approved transition rules.
- Keep participant-reported cash/UPI payment status explicitly unverified; never display it as processed or verified payment.
- Ensure notifications and booking activity records reflect each successful transition exactly once.
- Add negative tests for stale proposal approvals, unauthorized actions, duplicate actions, invalid statuses and cross-persona attempts.

**Gate 5:** Full Provider–Hirer lifecycle works with correct state transitions, mutual consent semantics and no misleading booking/payment claims.

### Phase 6 — Communications and notifications

**Routes:** `/communications`, `/communications/application`, `/communications/booking`, `/communications/attachments`, `/communications/controls`, `/provider/conversations`, `/hirer/conversations`, `/notifications`.

Work:
- Verify all routes share the same conversation records and do not create separate inbox stores.
- Complete conversation list, thread selection, read/unread state and participant filtering.
- Verify local message creation, ordering, empty state and persistence/reset behaviour.
- Verify attachment type/size restrictions, safe preview/download handling and error feedback. Preserve the current 2 MB limit unless approved authority changes it.
- Ensure communication context labels (application/booking) correspond to actual linked records.
- Verify notification recipient filtering, read state, deep links and event generation.
- Ensure simulated messages/notifications are never described as externally delivered or real-time.

**Gate 6:** Local communications and simulated notifications are consistent, recipient-scoped and fully testable.

### Phase 7 — Safety information and local safety records

**Routes:** `/safety`, `/safety/case`, `/safety/checkins`, `/safety/contacts`, `/safety/guidelines`, `/safety/history`, `/safety/incidents`, `/safety/report`, `/safety/restrictions`, `/safety/sos`, `/provider/safety`, `/safety-trust`.

Work:
- Complete trusted-contact management and manual check-in records using fictional/local demo data.
- Complete incident/report creation, history, case details and status visibility within the approved simulation scope.
- Verify persona ownership and ensure safety records are not exposed to unrelated demo personas.
- Clarify what each action does and does not do. A local report is not an emergency dispatch or guaranteed response.
- Ensure `/safety/guidelines`, `/safety/restrictions` and `/safety/sos` provide clear, accurate informational content and distinguish simulated controls from real services.
- Verify all safety links and escalation descriptions; do not invent emergency service integrations or contact details.

**Gate 7:** All safety routes are useful and transparent, with working local records and no false promise of real-world intervention.

### Phase 8 — Admin/moderator and investor demonstration

**Routes:** `/admin`, `/investor`, plus shared case, profile, safety, report and communication views.

Work:
- Map each Admin section to a specific approved moderation/demo task.
- Complete actionable review queues for profile reports, safety reports and other supported moderation records.
- Ensure actions update the shared simulation state and produce a visible action history/audit entry.
- Make moderator views read-only for private conversations unless the approved scope explicitly permits another action; preserve the existing source rule.
- Clearly label simulated counterpart approval and moderator actions.
- For restrictions, appeals, permission editing and platform settings, implement only the approved demo representation. Do not introduce production access control or claim that local restrictions enforce platform-wide security.
- Complete investor overview using internally consistent fictional demo metrics and explicit assumptions.

**Gate 8:** Every Admin and investor route has a complete, honest demo purpose; no navigation item leads to a dead-end or falsely functional control.

### Phase 9 — Full quality assurance and release verification

Work:
1. Execute all existing unit/domain tests and add tests for each newly corrected workflow.
2. Add route-level rendering tests for all 49 routes, including dynamic route IDs and unknown-ID states.
3. Add browser tests for every interactive form, tab, filter, modal, drawer, navigation item and state-changing control.
4. Run complete end-to-end journeys for Provider, Hirer and simulated Admin personas.
5. Test persona switching, localStorage persistence, reset, migration, storage failure, refresh and multiple tabs.
6. Test responsive breakpoints, keyboard navigation, focus management, form labels, contrast and screen-reader semantics.
7. Run lint, TypeScript checks, unit tests, production build and browser E2E in a clean environment.
8. Re-run source manifest/integrity checks and inspect changed files for accidental scope creep.
9. Update the 132-screen traceability register with evidence, test references and runtime acceptance status.
10. Produce release notes, known limitations, final defect register and verification report.

**Final gate:** All 49 routes pass route acceptance; all 132 screen IDs have a valid disposition and evidence; all in-scope end-to-end journeys pass; all excluded capabilities remain excluded; no critical/high-severity defects remain open. Any unresolved owner-authority decision must be explicitly recorded and cannot be labelled 100% complete.

---

## 5. Complete 49-route execution register

The route count below is derived from the 49 `src/app/**/page.tsx` files in the supplied ZIP. Shared components are intentionally reused; reuse is not a reason to omit route-specific verification.

| # | Route | Planned upgrade / acceptance focus |
|---:|---|---|
| 1 | `/` | Preserve persona selector; verify all three choices and navigation |
| 2 | `/demo` | Verify demo entry, persona selection and safe reset entry points |
| 3 | `/workspace` | Verify role-aware hub, navigation and shared-state summaries |
| 4 | `/explore` | Complete discovery search, filters, sorting, empty/error states |
| 5 | `/providers/[providerId]` | Verify public profile identity, tabs, missing/invalid ID handling |
| 6 | `/about` | Replace generic placeholder with approved, accurate platform information |
| 7 | `/how-it-works` | Ensure journey explanation matches actual implemented lifecycle |
| 8 | `/help` | Replace placeholder with useful demo guidance and supported help content |
| 9 | `/safety-trust` | Replace placeholder with accurate simulation safety/trust explanation |
| 10 | `/investor` | Verify illustrative metrics, assumptions and demo-only claims |
| 11 | `/provider` | Verify Provider landing, persona context and navigation |
| 12 | `/provider/dashboard` | Verify metrics, alerts, summaries and action links against state |
| 13 | `/provider/profile` | Complete structured profile/service/location/availability editing |
| 14 | `/provider/requests` | Complete request inbox, filters and requirement detail navigation |
| 15 | `/provider/applications` | Verify application submission and status consistency |
| 16 | `/provider/bookings` | Verify Provider booking list, details and allowed actions |
| 17 | `/provider/reschedule` | Verify shared proposal versioning and approval reset |
| 18 | `/provider/reviews` | Verify eligible reviews, submission and reciprocal review rules |
| 19 | `/provider/conversations` | Verify shared local conversation list and participant filtering |
| 20 | `/provider/safety` | Verify Provider safety entry and correct persona-owned records |
| 21 | `/hirer` | Verify Hirer landing, persona context and navigation |
| 22 | `/hirer/dashboard` | Verify requirement/application/booking summaries and action links |
| 23 | `/hirer/requirements` | Verify requirement list, filters, statuses and navigation |
| 24 | `/hirer/requirements/new` | Extend structured form; validation and truthful success/error handling |
| 25 | `/hirer/requirements/[requirementId]` | Verify details, applicants, actions and invalid-ID state |
| 26 | `/hirer/provider-details` | Verify selected Provider context and consistent profile data |
| 27 | `/hirer/compare` | Verify comparisons, missing data and navigation to provider/booking flows |
| 28 | `/hirer/bookings` | Verify Hirer booking list and proposal actions |
| 29 | `/hirer/reschedule` | Verify shared proposal versioning and mutual approval semantics |
| 30 | `/hirer/reviews` | Verify completion eligibility and review lifecycle |
| 31 | `/hirer/conversations` | Verify shared local conversations and participant filtering |
| 32 | `/bookings/[bookingId]` | Verify booking identity, participants, status and invalid-ID handling |
| 33 | `/communications` | Verify common inbox and conversation navigation |
| 34 | `/communications/application` | Verify application-linked conversation context and access filtering |
| 35 | `/communications/booking` | Verify booking-linked conversation context and access filtering |
| 36 | `/communications/attachments` | Verify file type/size handling, previews and errors |
| 37 | `/communications/controls` | Verify communication controls and truthful local-only messaging |
| 38 | `/notifications` | Verify recipient-specific notifications, read state and deep links |
| 39 | `/safety` | Verify safety centre navigation and record summaries |
| 40 | `/safety/case` | Verify case detail, owner visibility and status history |
| 41 | `/safety/checkins` | Verify manual check-in creation and history |
| 42 | `/safety/contacts` | Verify trusted-contact add/edit/remove and ownership |
| 43 | `/safety/guidelines` | Verify informational guidance and simulation limitations |
| 44 | `/safety/history` | Verify incident/check-in history and persona filtering |
| 45 | `/safety/incidents` | Verify local incident record creation and state updates |
| 46 | `/safety/report` | Verify report creation, validation and local-only disclosure |
| 47 | `/safety/restrictions` | Verify accurate informational/demo restrictions representation |
| 48 | `/safety/sos` | Verify informational-only emergency assistance explanation; no dispatch claim |
| 49 | `/admin` | Complete supported moderator queues, actions and action history |

**Route-family shared implementation:** `/provider/bookings`, `/hirer/bookings`, `/provider/reschedule`, `/hirer/reschedule` and `/bookings/[bookingId]` may reuse the existing booking workspace, but each route must be tested for its role, selected record and available actions. The five communication routes may reuse `ConversationsDemo`, but their context, filtering and deep-link behaviour must be tested independently.

## 6. Cross-route workflow acceptance journeys

### Journey A — Provider discovery to booking
1. Start at `/` and select the Hirer demo persona.
2. Open `/explore`, search/filter and inspect a Provider profile.
3. Create a structured requirement from `/hirer/requirements/new`.
4. Switch to a Provider persona and open `/provider/requests`.
5. Submit an application and verify it appears for the correct Hirer.
6. Switch to the owning Hirer and shortlist/select according to current rules.
7. Create a separate booking proposal.
8. Verify the booking is not confirmed after only one approval.
9. Approve the same proposal version as both participants (counterpart approval remains explicitly simulated).
10. Verify the confirmed state and corresponding notifications.

### Journey B — Booking change and completion
1. Open the same booking from both Provider and Hirer routes.
2. Create a reschedule proposal and verify proposal version increments.
3. Verify both approvals reset and the previously confirmed proposal remains pending replacement as designed.
4. Test cancellation and invalid transitions.
5. Provider declares completion; Hirer confirms completion or raises an issue.
6. Verify review eligibility and reciprocal review behaviour.
7. Verify participant-reported payment remains unverified.

### Journey C — Communications and notifications
1. Open application- and booking-linked conversations.
2. Send a local demo message.
3. Verify it appears in the same shared thread from the other participant persona.
4. Verify read state and recipient-specific notification behaviour.
5. Test attachment limits and invalid file handling.
6. Confirm no external delivery claims appear.

### Journey D — Safety and moderation
1. Create a fictional trusted contact and manual check-in.
2. Create a local incident/report record.
3. Verify the correct persona can view its own records.
4. Open the corresponding moderator queue.
5. Perform an approved demo moderation action and verify action history.
6. Confirm the UI does not imply emergency dispatch or production enforcement.

### Journey E — Persistence and reset
1. Create sample local records.
2. Refresh and verify supported local persistence.
3. Switch personas and verify ownership filtering.
4. Open a second tab and verify the existing storage-event behaviour.
5. Simulate storage failure where testable; verify no false durable-persistence claim.
6. Reset demo data and verify exact seed state restoration.

## 7. Quality standards applying to every route

Every route must satisfy the following checklist:

- Correct route title, page purpose and persona context.
- Working navigation in and out; no dead links or accidental loops.
- Data comes from the shared store/seed source, not hard-coded duplicate state.
- Correct empty, populated, invalid-ID and error states.
- Every visible button has a meaningful action or is explicitly disabled with a reason.
- Forms validate required fields and field formats against approved rules.
- Success appears only after a successful operation; failures explain what happened.
- State updates are reflected consistently across all routes using the same record.
- Ownership and participant filtering are correct for the local demo.
- Simulation-only labels are present wherever users could otherwise infer a real-world action.
- Responsive layout and keyboard-accessible interactions.
- Route-level test and traceability evidence are recorded.

## 8. Test strategy and measurable release gates

| Gate | Required evidence |
|---|---|
| Static integrity | Source manifest passes; no unintended file loss or scope creep |
| Code quality | Lint and TypeScript checks pass |
| Unit/domain | Existing and new domain tests pass, including negative transition tests |
| Route coverage | All 49 routes render and their route-specific states are tested |
| Screen traceability | All 132 screen IDs have a valid mapping and disposition |
| Browser acceptance | All visible interactions, forms, links, dialogs, tabs and filters work |
| E2E journeys | Journeys A–E pass from clean seed state |
| Persistence | Refresh, reset, migration, multi-tab and storage-failure behaviour verified |
| Accessibility | Keyboard, focus, labels, semantic structure and responsive checks pass |
| Release | Production build succeeds; final defect register and limitations published |

A test that has not actually been executed must be marked **Not Run**, not Passed. A screen with source code but no runtime evidence remains **Implemented — Runtime QA Pending**.

## 9. Defect severity and completion rules

- **Critical:** data corruption, cross-persona data exposure, false booking confirmation, unauthorized state transition, misleading emergency/payment/verification claim, app crash. Must be fixed before completion.
- **High:** core journey blocked, false success, broken primary navigation, incorrect participant/owner filtering, lost core records. Must be fixed before completion.
- **Medium:** secondary interaction, validation, state display or responsive issue with a workaround. Must be fixed or explicitly accepted by authority.
- **Low:** cosmetic inconsistency or minor content issue. Must be fixed or recorded with an approved disposition.

No open critical/high defect is compatible with the 100% completion claim. Medium/low issues require explicit disposition; they cannot simply disappear from the register.

## 10. Change control and unresolved authority decisions

The following must be treated as source/authority questions rather than guessed implementation details:

- The five traceability items blocked by owner approval (3), route decision (1) or mapping resolution (1).
- Any discrepancy between approved screen handoffs, workbook fields, current seed schema and existing workflow rules.
- Whether any placeholder or Admin section is intended to be operational in this simulation MVP or informational only.
- Any proposed new lifecycle status, mandatory form field, provider eligibility rule, pricing rule, cancellation rule or moderation power not already approved.

For each issue: record the source evidence, impact, options, recommendation and decision owner. Continue all independent work while the decision is pending; do not let one unresolved item block unrelated route upgrades.

## 11. Final deliverables

1. Upgraded existing application source, preserving architecture and working functionality.
2. Updated 49-route register with implementation and runtime acceptance status.
3. Updated 132-screen traceability register with route/component mapping and evidence.
4. Updated tests: domain/unit, route, component and browser E2E.
5. Final verification report with executed commands and actual results.
6. Defect register and approved unresolved-issues register.
7. Change log and release notes.
8. Clear simulation limitations and known constraints.

## 12. Execution rule

Proceed phase by phase, but do not use artificial implementation batches that omit routes. Within each phase, maintain an individual record for every affected route and every screen ID. Preserve existing functionality while extending it. A phase is complete only when its gate evidence exists. The project is complete only when the final release gate is satisfied.

**Recommended first implementation action:** Phase 0 baseline lock and route/screen traceability audit, followed by Phase 1 shared foundation fixes. Do not begin by redesigning pages or adding new infrastructure.

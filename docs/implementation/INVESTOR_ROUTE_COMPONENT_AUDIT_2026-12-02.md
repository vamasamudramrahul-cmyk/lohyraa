# LOHYRA Investor Route & Component Audit — 2 December 2026

## 1. Audit scope and authority

Audited INV-01–INV-10 against `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0` (UIUX-HANDOFF-002 V1.0), the current Next.js route/component tree, investor page, demo entry, shared simulation types/seed, and existing documentation.

The investor handoff approves ten distinct responsibilities. One consolidated `/investor` route is currently present; it does not yet evidence ten individually traceable narrative sections/views. The current application is a fictional, browser-local investor demonstration. It is not evidence of real market activity or operational readiness.

## 2. Route/component inventory

| Surface | Existing implementation | Audit observation |
|---|---|---|
| `/investor` | `src/app/investor/page.tsx` → `InvestorOverview` | One consolidated overview with mutable demo counts, six journey links, limitations panel and demo-control links. |
| `/workspace` | `src/app/workspace/page.tsx` → `SimulationHub` | Functional demo control centre; not an investor narrative sequence. |
| `/` | `src/app/page.tsx` → `DemoEntry` | Existing persona selector; retain its Provider/Hirer/Admin behavior unchanged. |
| `/demo` | `src/app/demo/page.tsx` → `DemoEntry` | Explicit demo-entry route; same selector component. |
| Demo entry investor link | `src/components/demo/demo-entry.tsx` | Investor overview link currently appears in hero/main content, not footer-only. This conflicts with the later project decision that the Investor link belongs in the public footer only. Recorded as a correction dependency; not changed during this audit. |
| Shared shell | `src/app/layout.tsx` | Global banner accurately labels investor simulation, fictional data, and lack of real authentication, payments, message delivery or emergency dispatch. |

No separate investor component family or per-screen routes were found.

## 3. Screen-by-screen traceability

| ID | Approved responsibility | Existing evidence | Status / gap |
|---|---|---|---|
| INV-01 | Investor Landing / Overview | `/investor` hero introduces a guided marketplace simulation and its audience. | **Partial.** Overview exists, but the ten-screen narrative is not separately traceable. |
| INV-02 | Problem & Opportunity | General hyperlocal marketplace context appears in the hero. | **Missing as a distinct narrative.** Approved illustrative fictional user stories are not present. |
| INV-03 | Proposed Solution & Platform Value | Hero describes discovery, requirements, applications and booking concepts. | **Partial.** General solution framing exists; provider/hirer value story is not separately structured. |
| INV-04 | Marketplace Business Model | Limitations panel states no real revenue/traction is represented. | **Partial.** No complete approved free-MVP/commercial-boundary narrative or future-model framing is present. No revenue claims should be added. |
| INV-05 | Service Categories & Initial Market Focus | No dedicated category/locality section found on `/investor`. | **Missing.** Four approved categories and Kukatpally/selected-nearby-locality focus are not presented there. |
| INV-06 | Provider & Hirer User Journeys | Six general demo journey links are present. | **Partial.** Provider and hirer journeys are not separately explained as approved step-by-step flows. |
| INV-07 | Trust, Safety & Verification | Safety demonstration link and limitations panel mention simulated workflows and no real verification/emergency dispatch. | **Partial.** Trust, privacy, verification, reporting/cases/appeals, trusted contacts/check-ins and SOS boundaries lack a structured narrative. |
| INV-08 | Launch Strategy & Geographic Focus | No launch/geography section found on `/investor`. | **Missing.** Must preserve initial locality scope and avoid implying all-Hyderabad coverage or unapproved expansion. |
| INV-09 | Investor Demonstration Environment & MVP Scope | Fictional provider count, live demo record counts, journey links, limitations panel, `/workspace`, and persona-selector link. | **Partial.** Demo access exists, but there is no guided investor sequence with explicit skip/revisit behavior. Admin access must remain restricted to the existing demo persona path. |
| INV-10 | Investor Contact & Closing Overview | No contact/closing section or configured investor-contact destination found. | **Missing.** Do not invent contact details or wire a form without an approved destination and field/copy decisions. |

## 4. Data and claim integrity

- `SimulationState` contains requirements, applications, bookings and messages. The investor page displays current requirement/application/booking array lengths as counts. These are mutable local demo records, not market demand, customers, transactions, revenue, traction or operating KPIs.
- The page labels the provider count as fictional and carries a simulation-only badge. Preserve this distinction wherever any count is shown.
- Seed data contains 12 fictional providers, 6 fictional hirers and one Admin demo persona. Seeded bookings, applications and messages are examples, not real activity.
- No investor metrics should be inferred from simulation-state counts. No revenue, growth, partnership, customer, demand, conversion or traction claims are supported.
- The limitations panel correctly states there is no real authentication, identity verification, background checks, production security validation, payment processing, external message delivery, push notifications, emergency dispatch, database persistence or cross-device synchronization. It also identifies counterpart approval as facilitator-controlled simulation, not independent consent.
- Do not imply live verification, payment processing, communications, emergency response, production security or operational readiness.

## 5. Navigation and integration observations

- The existing `/investor` route can host the ten approved investor responsibilities as traceable sections/views without creating a second application or duplicating simulation state.
- INV-09 should link into existing role-specific demo experiences, preserving the current selector and its behavior. Do not create another Admin entry or bypass the existing Admin demo persona boundary.
- The Investor overview currently links to `/workspace` and `/`. The `/` and `/demo` surfaces both render `DemoEntry`; preserve the selector behavior.
- Later project direction says Investor navigation belongs in the public footer only. The current `DemoEntry` hero/main-content link is a known inconsistency. Correct placement only as part of an explicitly authorized cohesive public-shell correction; this audit did not alter it.
- INV-10 contact action remains gated on a configured, approved destination and content. No placeholder personal contact details or nonfunctional form should be invented.

## 6. Recommended integration approach

1. Retain `/investor` and extend the existing page into ten individually traceable narrative sections/views for INV-01–INV-10.
2. Use only approved project facts, the four categories, approved initial locality scope, and clearly marked fictional illustrative stories.
3. Keep all mutable simulation counts explicitly labelled as fictional demo-record counts; preferably do not present them as performance metrics.
4. Preserve direct links to existing demo journeys and the unchanged persona selector. Avoid duplicate routes/state systems.
5. Keep INV-10 as a closing summary without a contact action until a real configured destination and approved form requirements exist.
6. Align Investor link placement with the later footer-only decision when the public footer is implemented/authorized; do not change persona selection as part of that correction.

## 7. Constraints and verification

- No database, backend, external integration, production authentication, live payment, live messaging or emergency dispatch.
- Preserve one shared `SimulationProvider`/simulation store and same-browser localStorage persistence with its in-memory fallback.
- No application code, route behavior, seed data or shared state was changed during this audit.
- Static source inspection only. No successful build, test run, browser journey or runtime behavior is claimed. Next.js and Vitest executables remain unavailable in the current partial dependency installation.

## 8. Audit conclusion

INV-01–INV-10 are approved responsibilities, but the current implementation is one partial investor overview rather than ten complete, traceable narrative screens. INV-01, INV-03, INV-04, INV-06, INV-07 and INV-09 have partial coverage; INV-02, INV-05, INV-08 and INV-10 are missing as distinct content. No code change is authorized or necessary merely to record these audit findings.

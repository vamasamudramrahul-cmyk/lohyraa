# LOHYRA Safety Route & Component Audit — 2026-12-02

## Scope and method
Audited the existing application routes, shared safety component, simulation types/store/seed, and the screen-ID traceability register for SAFE-01–SAFE-11. This is an implementation audit only; no application code, state shape, or runtime behavior was changed.

## Governing constraints
- Simulation-only; fictional records and local browser state.
- No real emergency dispatch, live tracking, continuous monitoring, external contact notification, or guaranteed response.
- Safety records must remain persona-scoped; do not expose one persona's private records to another.
- Preserve the single SimulationProvider and existing localStorage architecture.
- Do not invent workflow details, statuses, evidence rules, retention rules, or controls absent from approved source material.

## Current implementation evidence

### Shared data and state
- `SafetyRecord` is a generic record with `id`, `ownerId`, `kind`, `detail`, `time`, and optional `primary` only (`src/lib/simulation/types.ts`).
- `SimulationState.safety` is a single array; there are no typed contact, check-in, report, incident, case, appeal, evidence, or SOS event models.
- `normalize()` retains safety records only when `ownerId` is a string; persona scoping is otherwise delegated to helpers (`src/lib/simulation/store.tsx`).
- Seed data contains one fictional manual check-in for `provider_demo_01` (`src/lib/simulation/seed.ts`).
- `SafetyDemo` supports recording a trusted-contact name, a check-in note, or an incident description. It lists matching records for the active persona, marks a contact primary, enforces a maximum of three contacts, and clears the previous primary when adding a new primary. It does not support editing/removing contacts, check-in lifecycle states, or structured incident fields.
- The shared component displays a simulation-only notice stating no contact is notified, no live location is tracked, and no emergency response is initiated.

## Screen-by-screen findings

| ID | Approved screen title (traceability register) | Existing route / representation | Audit result | Evidence and gaps |
|---|---|---|---|---|
| SAFE-01 | Safety Centre | `/safety` — `DemoModule` placeholder | Placeholder | Static links/topics only. No safety-centre dashboard, persona-owned records summary, or navigation actions to the safety workflows. |
| SAFE-02 | Trusted Contacts Management | `/safety/contacts` — `SafetyDemo(kind="contacts")` | Partial | Add-only fictional contact name; primary selection and three-contact cap exist. No edit/remove, consent/privacy explanation, or contact detail fields. |
| SAFE-03 | Safety Check-ins | `/safety/checkins` — `SafetyDemo(kind="checkins")` | Partial | Add-only manual note. No active/completed/cancelled/missed lifecycle or complete/cancel actions. No continuous tracking is present. |
| SAFE-04 | Report a User | `/safety/report` — `DemoModule` placeholder | Placeholder | Static concern categories only. No report form, related-user/context capture, optional evidence, generated report/case record, or reporter case tracking. |
| SAFE-05 | Incident Reporting | `/safety/incidents` — `SafetyDemo(kind="incidents")` | Partial | Add-only free-text incident record. No structured optional booking/participant context, priority, evidence, or case investigation workflow. |
| SAFE-06 | SOS / Emergency Assistance | `/safety/sos` — emergency guidance `DemoModule` | Guidance-only placeholder | Explicitly says this is not dispatch and directs immediate-danger users to local emergency services. No simulated SOS confirmation/result flow exists. Do not add real calling, dispatch, tracking, or response claims. |
| SAFE-07 | Safety Case Details | `/safety/case` — `DemoModule` placeholder | Placeholder | Static fictional case labels only. No case-specific record, authorized visibility, timeline, updates, or evidence view. |
| SAFE-08 | Safety Case Tracking | Traceability maps to the safety case demo; no separate route/component | Not independently implemented | `/safety/case` is the only representation and is static. No own-case list, status tracking, or case-linked navigation. |
| SAFE-09 | Safety Guidelines & Resources | `/safety/guidelines` — `DemoModule` | Informational placeholder | Static guidance topics. No richer resource organization or source-specific content is evidenced in the current implementation. |
| SAFE-10 | Safety Restrictions & Account Protection | `/safety/restrictions` — `DemoModule` | Informational placeholder | Static topics mention visibility, reporting/blocking and review status. No actual restriction/account-protection state or controls; do not infer that block/mute functionality is approved. |
| SAFE-11 | Safety History | `/safety/history` — `DemoModule` | Placeholder | Static sample events only. No persona-scoped event history derived from safety records or linked case/check-in actions. |

## Cross-route observations
- `/provider/safety` is an additional `DemoModule` placeholder with links/topics for reporting, incident recording, trusted contacts and guidelines; it does not add distinct workflows.
- `SafetyDemo` is shared by contacts, check-ins and incidents, but its generic `detail` field cannot represent the approved screen-specific data and lifecycle requirements.
- `moderation` is a `string[]`, not a structured safety report/case model. It must not be treated as a complete reporting or case-management implementation.
- No separate typed safety-case, report, incident, appeal, attachment/evidence, or simulated SOS entities exist in the inspected state model.
- Existing persona scoping helpers are used by the safety component; preserve that ownership boundary when implementing future workflows.

## Priority gaps for implementation planning
1. Establish approved screen-level requirements and data ownership for SAFE-01–SAFE-11 before changing the shared model.
2. Extend trusted contacts beyond add-only behavior while preserving the three-contact maximum and one-primary rule.
3. Model manual check-in lifecycle actions explicitly; do not add background tracking or real reminders.
4. Implement reporting and incident records as distinct, persona-scoped simulated workflows, with case references only where approved.
5. Keep SOS strictly simulated and visibly non-operational; maintain immediate-danger guidance to contact local emergency services.
6. Provide distinct case details/tracking and history representations without creating a parallel case system separate from approved admin/complaint workflows.
7. Keep guidelines and restrictions informational unless approved screen details explicitly authorize controls.

## Verification limits
- Static source inspection completed.
- No application code or state was changed by this audit.
- Runtime/build/test verification was not performed. The working environment previously lacked `node_modules/.bin/next` and `node_modules/.bin/vitest`; do not interpret this audit as a passing build or test result.

## Files inspected
- `src/app/safety/page.tsx`
- `src/app/safety/contacts/page.tsx`
- `src/app/safety/checkins/page.tsx`
- `src/app/safety/report/page.tsx`
- `src/app/safety/incidents/page.tsx`
- `src/app/safety/sos/page.tsx`
- `src/app/safety/case/page.tsx`
- `src/app/safety/history/page.tsx`
- `src/app/safety/restrictions/page.tsx`
- `src/app/safety/guidelines/page.tsx`
- `src/app/provider/safety/page.tsx`
- `src/components/simulation/safety.tsx`
- `src/lib/simulation/types.ts`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/seed.ts`
- `docs/screen-id-traceability.json`
- `docs/SIMULATION_MVP_SCOPE.md`

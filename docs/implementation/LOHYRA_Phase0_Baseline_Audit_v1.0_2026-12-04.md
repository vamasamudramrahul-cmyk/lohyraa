# LOHYRA — Phase 0 Baseline Lock & Source Audit

**Phase:** 0 — Baseline lock, source audit and route contract  
**Date:** 4 December 2026  
**Baseline archive:** `LOHYRA_Simulation_MVP_v1.1.1_Combined_Provider_and_Hirer_Workbooks_2026-12-02(3).zip`  
**Application folder:** `LOHYRA_Simulation_MVP_v1.1.1_Integrated`  
**Application source changed:** No. This is an audit-only checkpoint.

## 1. Executive result

**Phase 0 status: PARTIALLY COMPLETE — source baseline locked and integrity verified; runtime baseline blocked by incomplete dependency installation.**

The original ZIP is available in the working container and was inspected directly. The archive contains the Next.js/React/TypeScript application, 49 App Router pages, the 132-record screen register, implementation handoffs, source seed JSON, and Provider/Hirer workbook source files. The source manifest validates successfully after restoring the generated TypeScript build-info file to its exact archive version following the attempted type-check. No application source or business rule was modified during this phase.

## 2. Baseline integrity and environment

| Check | Result | Evidence |
|---|---|---|
| Archive SHA-256 | Recorded | `05a82060242ab4e55843e868d646f6b53257acfb5a0034dc5b04f06d70d80cab` |
| `SOURCE_MANIFEST.sha256` | PASS | 191 manifest entries checked; all 191 passed |
| Node | PASS | `v22.16.0` |
| npm | PASS | `10.9.2` |
| `npm ci --ignore-scripts --no-audit --no-fund` | BLOCKED | Command timed out at 180 seconds; package installation incomplete |
| TypeScript project check (`tsc --noEmit`) | BLOCKED | TS2688 missing type definitions: aria-query, estree, json-schema, json5, node, react, react-dom |
| Vitest | NOT RUN | `vitest` executable/package unavailable |
| Next.js production build | NOT RUN | `next` executable/package unavailable |
| Browser/E2E | NOT RUN | No runnable Next.js server or browser test runtime |
| TypeScript/TSX syntax transpilation | PASS | {"files":95,"errors":0,"examples":[]} |

The partial `node_modules` directory is not accepted as a valid installation. No dependency or lockfile edits were made. The committed `package-lock.json` remains the install source of truth. The attempted `tsc --noEmit` updated `tsconfig.tsbuildinfo`; that generated file was restored byte-for-byte from the original ZIP and the full 191-entry manifest was rechecked successfully.

## 3. Route inventory

- App Router page files: **49**.
- Dynamic routes: /bookings/[bookingId], /hirer/requirements/[requirementId], /providers/[providerId].
- Routes directly importing the generic `DemoModule`: /about, /help, /safety-trust.
- The exact route-to-page/component import inventory is in `LOHYRA_Phase0_Route_Acceptance_Register_v1.0.csv`.

Shared components are intentionally reused by Provider/Hirer booking, rescheduling, reviews, communications, and safety routes. Shared implementation does not remove route-specific acceptance obligations.

## 4. Screen register reconciliation

The current `docs/screen-id-traceability.json` contains **132 unique records**.

### Current source register status counts

| Register status | Count |
|---|---:|
| excluded | 7 |
| implemented | 63 |
| partially implemented | 54 |
| placeholder | 8 |


### Acceptance disposition counts

| Acceptance disposition | Count |
|---|---:|
| `blocked-pending-owner-approval` | 3 |
| `blocked-pending-route-decision` | 1 |
| `excluded-by-approved-scope` | 7 |
| `implemented-source-evidence-runtime-qa-required` | 63 |
| `mapping-unresolved` | 1 |
| `not-implemented-or-intentionally-unavailable` | 8 |
| `partial-implementation-acceptance-gap` | 49 |


All 132 records currently state `runtime_acceptance = not-yet-verified`. Historical implementation status is therefore source evidence only, not a runtime pass.

**Active-screen arithmetic conflict:** 132 total records minus 7 explicitly excluded records (`AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-06, HIR-05`) gives **125 active records**. Existing project notes also state **126 active screens**. This is a one-screen discrepancy and must remain an explicit owner-level reconciliation item. No screen has been silently added, removed, or reclassified to force the count to 126. The six authentication records remain excluded, as does HIR-05 favourites/saved providers.

The screen-level route-candidate crosswalk is in `LOHYRA_Phase0_Screen_ID_Crosswalk_v1.0.csv`. Candidate mapping derived from route strings and module groupings is a navigation aid; unresolved or module-only mappings still require approved handoff confirmation.

## 5. Authority and scope controls retained

- Preserve `/` and `/demo` persona selection for Provider, Hirer and Admin simulation personas. This is not authentication.
- Preserve the current Next.js App Router, React/TypeScript architecture and shared local simulation store.
- Preserve browser `localStorage` simulation persistence and seed/reset model.
- Do not add a database, backend, real authentication, OTP, identity verification, payment processing, live messaging delivery, or emergency dispatch.
- Preserve mutual booking approval: both participants must approve the same current proposal version before confirmation.
- Do not implement AUTH-01–AUTH-06 or HIR-05 under the current scope.
- Do not claim a booking, payment, verification, message delivery or safety response occurred in the real world.

## 6. Known baseline defects / unresolved decisions carried forward

1. **PUB-02 route ownership:** `/explore` is already used for provider discovery; do not repurpose it without the route authority decision.
2. **PUB-05, PUB-07, PUB-08 approval:** About, Safety & Trust and Help/Contact remain owner-approval/content dependent. Do not invent policy, support channels or form behaviour.
3. **PRO-15 mapping:** source register says it is not mapped separately; retain as unresolved until source handoff mapping is established.
4. **Active-screen count:** 125 by current register arithmetic versus 126 in prior control notes.
5. **Requirement form false-success defect:** non-Hirer rejection may still be followed by a success UI state; this is a Phase 1 fix.
6. **Requirement schema gap:** creation form is narrower than the structured Hirer workbook/seed data; Phase 4 must align fields with approved sources.
7. **Admin placeholder/empty modules:** several Admin functions are navigation or informational states, not completed operational workflows.
8. **Runtime verification:** unit tests, full type check, production build and browser acceptance remain blocked.

## 7. Gate 0 disposition

| Gate requirement | Status |
|---|---|
| Source archive available and identified | PASS |
| Source manifest integrity | PASS |
| 49-route inventory | PASS |
| 132-ID register inventory | PASS |
| Exclusions and scope boundaries retained | PASS |
| Route/screen candidate crosswalk created | PASS — candidate mappings must be source-approved where ambiguous |
| Dependency installation | BLOCKED |
| Test/type/build baseline | BLOCKED / NOT RUN |
| Browser acceptance baseline | NOT RUN |
| Fully reproducible runtime baseline | NOT YET ESTABLISHED |

**Gate 0 is not yet passed.** The source baseline is locked and route/screen inventory artifacts are prepared, but runtime reproducibility is a required gate. The next action is to restore dependencies from the existing lockfile in a network-capable environment or approved package cache, then rerun Vitest, type-check and build before application edits begin.

## 8. Deliverables

- `LOHYRA_Phase0_Baseline_Audit_v1.0_2026-12-04.md`
- `LOHYRA_Phase0_Route_Acceptance_Register_v1.0.csv`
- `LOHYRA_Phase0_Screen_ID_Crosswalk_v1.0.csv`

No application code was changed in Phase 0.

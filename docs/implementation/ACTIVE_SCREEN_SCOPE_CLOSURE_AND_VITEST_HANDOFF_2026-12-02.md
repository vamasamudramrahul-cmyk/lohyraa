# LOHYRA — Active Screen Scope Closure & Vitest Handoff

**Date:** 2 December 2026  
**Baseline:** `LOHYRA_Simulation_MVP_v1.1.1_Integrated`  
**Purpose:** Reconcile the screen traceability register against checked-in implementation evidence, identify decisions that cannot be made without owner approval, and prepare a repeatable test handoff. This is not final release acceptance.

## 1. Register reconciliation

The traceability register contains **132 unique Screen IDs**. Seven are explicitly excluded by current scope (AUTH-01–AUTH-06 and HIR-05), leaving **125 active IDs by arithmetic**. The earlier 126-active statement remains an unresolved owner/control-document discrepancy. This update does not invent an eighth exclusion or silently change the approved scope.

The register has been updated with:
- Explicit acceptance dispositions for every Screen ID.
- A runtime acceptance field set to `not-yet-verified` for every entry.
- Corrected source titles and mappings for INV-01–INV-10, based on the actual ten section IDs and headings in `src/app/investor/page.tsx`.
- Evidence-based status corrections for explicit contradictions in Provider, dashboard, Safety and Admin entries.
- Clear notes where a capability is intentionally unavailable or outside the MVP.

## 2. Current disposition counts

| Disposition | Count | Meaning |
|---|---:|---|
| Implemented source evidence; runtime QA required | 63 | A source representation is present; not yet accepted in a running browser. |
| Partial implementation / acceptance gap | 49 | Some representation exists, but the register or approved workflow still identifies a gap. |
| Not implemented or intentionally unavailable | 8 | No functional implementation is claimed; several are deliberately excluded by simulation-only boundaries. |
| Blocked pending owner approval | 3 | PUB-05 About, PUB-07 Safety & Trust, PUB-08 Help & Contact. |
| Blocked pending route decision | 1 | PUB-02 Explore Services. `/explore` remains provider discovery/PUB-03 and is not reassigned. |
| Mapping unresolved | 1 | PRO-15 grouped responsibility lacks an independently evidenced mapping in the current register. |
| Excluded by approved scope | 7 | AUTH-01–AUTH-06 and HIR-05. |
| **Total** | **132** | All registered IDs accounted for. |

The 63 source-evidenced entries are not described as accepted: every entry remains `runtime_acceptance: not-yet-verified` until the test/build/browser gate is completed.

## 3. Important register corrections

### Investor

INV-01–INV-10 now carry the actual section headings from the existing Investor page. Their previous `placeholder` statuses were stale. The `/investor` page contains individually identified section anchors and content. This corrects traceability only; it does not certify runtime behavior.

### Provider and dashboard gaps

- PRO-04 remains partial: category-specific professional details are not implemented.
- PRO-10 remains partial: portfolio moderation integration remains pending.
- PRO-15 remains mapping-unresolved/partial; no independent screen mapping is invented.
- PRO-16, PD-09 and HD-08 remain placeholders because account/dashboard settings are not implemented.
- PD-07 remains a placeholder/deferred requirement. A Provider earnings/payment summary is **not required** and must not be added. Payment entries remain booking-level participant reports only.

### Safety

SAFE-06 is partial: informational emergency guidance exists, but no real SOS call, dispatch, live location or guaranteed response exists.

### Admin

ADM-01–ADM-20 have been reconciled against `src/app/admin/page.tsx` and the Admin consolidation report. ADM-13 is implemented in the current source: it contains a review inventory, moderation states, report-review action, removal confirmation and Admin action-history logging. This corrects an earlier stale consolidation note that called structured review records unavailable. Publication thresholds and appeal rules remain unresolved; marking a review `Visible` does not automatically publish it publicly.

Other unavailable Admin capabilities remain unavailable where the source has no corresponding structured records or approved workflow (verification submissions, restriction enforcement, appeals, announcement composer, category/locality editors, permission editor, platform-wide settings).

## 4. Approval and owner decisions still required

These cannot be responsibly resolved by implementation inference:

1. Confirm whether the active count is 125 or 126 and update the controlling register/control note accordingly.
2. Confirm PUB-02 canonical route ownership. Existing `/explore` remains provider discovery; no second route is invented.
3. Approve the complete About Us handoff before replacing `/about`.
4. Approve Safety & Trust content/design before replacing `/safety-trust`.
5. Approve Help & Contact FAQ taxonomy, form fields, validation and success behavior before replacing `/help`.
6. Supply the approved source specification/mapping for PRO-15 if it must be accepted as a separate responsibility.

No placeholder content, new support form, personal-data field, policy promise or unapproved locality has been invented to close these gates.

## 5. Explicitly not required / not to be added

- Provider/Hirer payment summaries or earnings dashboards.
- Wallet, payment processing, reconciliation or payout features.
- Production authentication, account security or role permissions.
- HIR-05 favourites.
- Live message delivery, email/SMS/push delivery, SOS dispatch or live tracking.
- Verification, enforcement, restriction or appeals workflows without approved data structures/specifications.

## 6. Vitest handoff

The checked-in package scripts define:

```bash
npm test
```

which runs `vitest run`. To run one focused file:

```bash
npx vitest run path/to/file.test.ts
```

To restore the exact locked dependency tree in a network-enabled local environment:

```bash
npm ci
npm test
```

Then run the broader release checks:

```bash
npx tsc --noEmit
npm run build
```

Do not treat a successful Vitest run alone as final acceptance. Browser QA is still required for the primary Provider, Hirer and Admin journeys.

### Current execution environment limitation

In the inspected working directory, `node_modules/.bin` has no `next`, `vitest` or `tsc` executable, and the `next`, `vitest`, `typescript`, `react` and `@types/react` package directories are absent. The earlier dependency installation attempt timed out. Therefore this handoff does **not** claim Vitest, type-check or build success. The user can execute the commands above in their network-enabled local environment after dependency installation.

## 7. Verification performed for this handoff

- Parsed the traceability JSON and confirmed 132 unique IDs.
- Confirmed seven exclusions and 125 active IDs by arithmetic.
- Confirmed ten Investor section IDs/titles in `src/app/investor/page.tsx`.
- Inspected all 20 Admin section mappings in `src/app/admin/page.tsx`.
- Confirmed exactly three direct `DemoModule` route placeholders remain: `/about`, `/help`, `/safety-trust`.
- No application runtime behavior was changed in this scope-closure update; only traceability metadata and documentation were corrected.

## 8. Release disposition

**Not final / not release-ready.** The source register is now more honest and fully dispositioned, but the 125/126 owner decision, PUB-02 route decision, three public-page approvals, PRO-15 mapping and runtime QA remain open. Execute Vitest and the wider checks after restoring dependencies, then complete desktop browser acceptance and produce the final release report.

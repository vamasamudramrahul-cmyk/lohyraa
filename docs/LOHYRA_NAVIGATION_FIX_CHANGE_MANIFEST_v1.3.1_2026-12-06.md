# LOHYRA — Navigation Fix v1.3.1 Change Manifest

**Date:** 2026-12-06  
**Follow-up to:** Navigation fix v1.3.0

## Modified files

| File | Exact change | Reason |
|---|---|---|
| `src/components/provider/requests.tsx` | Moved `"use client";` to the first line, before all imports. | Recipient's Windows production build showed that an import preceding the directive caused Next.js to treat the component as a Server Component and reject its React hooks. |
| `src/components/demo/demo-entry.test.tsx` | Added a `next/navigation` mock with a `useRouter().push` spy; added a test asserting Provider persona entry requests `/provider/dashboard`. | The recipient's three existing tests failed because `DemoEntry` now calls `useRouter()` but the isolated tests do not mount an App Router. |

## Added files

| File | Purpose |
|---|---|
| `docs/LOHYRA_NAVIGATION_FIX_VERIFICATION_REPORT_v1.3.1_2026-12-06.md` | Records recipient's Windows test/build results, evidence-backed corrections, local verification, and remaining checks. |
| `docs/LOHYRA_NAVIGATION_FIX_CHANGE_MANIFEST_v1.3.1_2026-12-06.md` | This manifest. |

## Removed files

None.

## Unchanged

- `src/components/demo/demo-entry.tsx` application navigation implementation.
- `src/app/layout.tsx` and root `SimulationProvider`.
- `src/lib/simulation/store.tsx`.
- `src/lib/simulation/storage.ts` and `lohyra.simulation.v1` Local Storage key.
- Seed data, simulation domain logic, business workflows, UI, and `LOHYRA.` branding.
- `package.json` and `package-lock.json`; no dependency changes.
- All existing project files and route/screen inventory.

## Validation status

- TypeScript: PASS in the current environment.
- Release-integrity: PASS in the current environment.
- Vitest: BLOCKED in the current Linux environment by the absent Linux Rollup optional binary; rerun on recipient's Windows environment.
- Production build: not yet verified after the directive correction; rerun on recipient's Windows environment.
- Browser acceptance: not run.

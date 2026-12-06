# LOHYRA v1.2.1 — Test Expectation Correction

Date: 2026-12-06

## Finding

The Windows verification run reported 124 passing tests and one failing assertion in `src/lib/simulation/scope.test.ts`.

The failing assertion expected all 14 seeded Hirer requirements to have status `Draft`. That expectation conflicts with the approved v1.2 requirement behaviour: existing workbook requirements are made available as `Open` (the UI's Ready to Match state), and legacy Draft records are migrated to Open. Newly created requirements are also created as Open.

The seed builder already maps workbook `Draft` rows to `Open`; the migration test already verifies that legacy Draft records become Open. The implementation was therefore consistent with the approved correction. The remaining assertion was stale.

## Change

Updated the catalogue test to assert that all 14 seeded requirements have status `Open`, rather than `Draft`.

No application runtime code, business rules, screens, routes, persona behaviour, or stored data shape was changed.

## Required verification

Run:

```powershell
npm test
npx tsc --noEmit
npm run build
npm run check:release-integrity
```

Expected test result: 23 test files passed and 125 tests passed, provided no other environment-specific failures occur.

This document records the source-level correction. It does not claim the commands above have been run against the user's Windows environment.

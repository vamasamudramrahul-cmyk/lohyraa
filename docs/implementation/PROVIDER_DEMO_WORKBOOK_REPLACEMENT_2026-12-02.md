# Provider Demo Workbook Replacement — 2026-12-02

## Source

`docs/source-data/LOHYRA_Provider_Demo_Data_Collection_Workbook_V1.0.xlsx`

The checked-in `src/lib/simulation/provider-workbook-data.json` was compared sheet-by-sheet with the supplied workbook. The source records match; the integration work below makes the current Provider seed authoritative, closes the stale 12-provider assertions, and preserves the workbook's pricing semantics.

## Dataset

- 20 Provider personas (5 per approved category)
- 60 service records
- 100 availability records
- 60 skill records
- 30 portfolio records (at least one per Provider)
- All 20 profiles are Draft and Hidden in the supplied workbook; they remain undiscoverable until explicitly reviewed and made Visible.
- The 4 `Depends on service` price records retain that exact pricing type rather than being coerced to Fixed.

## Integration changes

- Provider personas and profile seeds continue to be sourced from the supplied workbook.
- Provider profile migration version is now `provider-workbook-v1.0-replacement-2026-12-02`. Old persisted provider profile seeds are replaced by the current workbook seed; current-version user edits remain preserved.
- Added `Depends on service` to the service pricing type and Provider profile editor.
- Updated provider catalogue and test expectations from 12 to 20, with five Providers per approved category.
- Preserved the existing Provider/Hirer/Admin persona selector architecture, shared simulation state, and no-backend constraint.
- No bookings, applications, or reviews were fabricated for the new Providers.

## Validation status

- Workbook-to-JSON record comparison: passed (all source sheets matched).
- Dataset counts and category distribution: checked against workbook.
- TypeScript/Vitest/production build: not run in this environment because project-local dependencies are absent. Run `npm ci`, `npx tsc --noEmit`, `npm test`, and `npm run build` in the extracted project.

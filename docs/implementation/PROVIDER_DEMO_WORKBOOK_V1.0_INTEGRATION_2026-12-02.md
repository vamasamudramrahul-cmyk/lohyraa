# Provider Demo Workbook V1.0 Integration — 2026-12-02

## Source
`LOHYRA_Provider_Demo_Data_Collection_Workbook_V1.0.xlsx`

## Imported workbook records
- 20 fictional Provider master personas (PROV-001–PROV-020)
- 20 location records
- 60 service records
- 100 availability records
- 85 skill records
- 30 portfolio records
- 5 validation-log entries

## Integration behaviour
- Replaced the previous 12 Provider demo personas with the 20 workbook personas.
- Replaced fabricated provider/service catalogue records with workbook-backed records.
- Provider IDs map deterministically to `provider_demo_01`–`provider_demo_20`.
- Imported profile, locality, category, experience, languages, service pricing/modes, availability, skills and portfolio metadata.
- Preserved workbook profile status `Draft`, visibility `Hidden`, and verification status `Not verified`.
- Services retain workbook `active` values, but hidden profiles remain absent from public discovery until a Provider explicitly changes visibility through the existing demo profile editor.
- No photos, identity checks, verification claims, reviews, bookings, ratings or customer relationships were fabricated.
- Workbook validation-log observations are retained in the imported JSON source.
- Legacy saved provider profiles without `sourceWorkbookVersion: V1.0` are migrated to the workbook seed so old demo data cannot override the new workbook. Later edits to workbook-backed profiles are retained.
- No database, backend, authentication or external service added.

## Verification scope
Static source and workbook-record checks are performed during packaging. The full Vitest suite, TypeScript check and production build must be rerun in the user's Windows environment after extracting the updated archive.

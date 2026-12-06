# Hirer Demo Workbook V1.0 Integration — 2 December 2026

## Assignment
Replace the previous six-person Hirer demo catalogue and single sample requirement with the user-supplied `LOHYRA_Hirer_Demo_Data_Collection_Workbook_V1.0.xlsx`, mapped into the existing simulation-only application schema.

## Source workbook mapping

| Workbook sheet | Rows integrated | Application mapping |
|---|---:|---|
| Hirer_Master | 10 | Ten Hirer personas, profile headline/about, age band, customer type, language list, Draft state and fictional-data marker |
| Hirer_Locations | 10 | General Hyderabad locality, preferred service radius and location note |
| Hirer_Service_Requirements | 14 | Fourteen requirement records, all retained as Draft |
| Hirer_Budgets | 14 | INR minimum/maximum, pricing unit, flexibility and notes |
| Hirer_Availability | 37 | Requirement-linked day/time preferences and flexibility |
| Hirer_Preferences | 49 | Requirement-linked Must-have/Preferred service preferences |
| Hirer_Languages | 30 | Hirer language preferences and Preferred/Acceptable levels |
| Validation_Log | 7 | Preserved in the imported workbook data for traceability; unresolved source issues are not silently rewritten |

The original source workbook is preserved at `docs/source-data/LOHYRA_Hirer_Demo_Data_Collection_Workbook_V1.0.xlsx`. Its structured data is preserved in `src/lib/simulation/hirer-workbook-data.json` and mapped in `src/lib/simulation/seed.ts`.

## Behaviour and safety boundaries

- Existing Provider and Admin personas, role selector and simulation architecture remain unchanged.
- Hirer IDs remain compatible with existing `hirer_demo_01` through `hirer_demo_06` references; four additional Hirer personas are added.
- All ten workbook profiles and fourteen requirements remain Draft because the workbook explicitly says they require human review. Draft requirements are not exposed to Providers and cannot receive applications or be shortlisted.
- Hirer requirements detail now shows workbook-provided service scope, service mode, frequency, urgency, budget, preferred availability, preferences, language list and additional notes.
- Hirer dashboard shows the profile headline/about and general locality/customer-type/language context. Internal notes are retained in data but not displayed publicly.
- No bookings, applications, payment records, provider relationships or completed outcomes were generated from the workbook. The two retired seed bookings and their linked sample messages/notice/payment/case records are removed during migration rather than being reassigned to unrelated workbook personas.
- The unnecessary Provider/Hirer dashboard payment-summary cards and their selector/tests were removed, consistent with the explicit scope decision that those summaries are not required. Booking-level participant-reported payment records remain unchanged.
- Existing browser localStorage data is migrated without clearing unrelated user-created requirements or simulation records. The old `REQ-DEMO-001` sample requirement and `APP-DEMO-001` sample application are removed; workbook requirement records are added if missing. The old two sample booking IDs and their linked seed records are also removed to avoid attributing an unsupported service history to the replacement Hirers.
- No database, backend, external service, authentication, or production persistence was introduced.

## Source workbook validation notes retained

The workbook's Validation_Log includes open/under-review items for business-owner customer type mapping, missing structured occupation/employment fields, target dates, advance-booking preference, preference dropdown validation, and Draft status review. These have not been silently resolved by the integration. The workbook's HVAL-006 fortnightly-frequency mapping remains as supplied.

## Verification

- Workbook rows parsed: 10 Hirer profiles, 10 locations, 14 requirements, 14 budgets, 37 availability rows, 49 preference rows, 30 language rows, 7 validation-log rows.
- Source-level test assertions added for counts, Draft status, owner linkage and INR budget/availability mapping.
- Full project type-check, Vitest and production build are not run in this container because the extracted project has no installed dependencies. The previous user-reported 44/44 test pass and successful production build apply to the prior archive, not this new workbook integration.

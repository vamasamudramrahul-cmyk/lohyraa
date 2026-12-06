# Safety & Case Tracking Integration — 2026-12-02

## Scope
Replaced the safety case route's reports-only view with a unified, role-scoped view of booking-linked dispute cases and safety reports.

## Implemented
- `/safety/case` now reads the existing shared `disputeCases` and `safety` collections.
- Provider/Hirer personas see a booking case only when they are its opener or respondent.
- Admin demo persona can inspect all existing booking-linked cases and safety reports.
- Safety reports remain visible only to their owner and the Admin demo persona.
- Booking case cards show booking reference, category, description, status, created/updated timestamps, and participant context.
- Safety report cards show their recorded state and timestamp; no unsupported investigation status is invented.
- Added direct links to reporting and safety history.

## Boundaries preserved
- No new case lifecycle or enforcement rules were added.
- Admin status changes remain in the existing Admin workspace.
- No claim of formal investigation, guaranteed dispute resolution, real emergency response, or external notification.
- No schema migration or new persistence layer; existing shared browser simulation state is reused.

## Verification
- Source syntax and manifest integrity checked after the change.
- Full Next.js build, project-wide type-check, Vitest, and browser interaction QA remain pending because dependencies are incomplete in this environment.

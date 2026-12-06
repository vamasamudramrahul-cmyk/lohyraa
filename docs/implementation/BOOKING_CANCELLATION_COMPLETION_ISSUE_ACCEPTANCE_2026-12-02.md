# Booking cancellation, completion and issue acceptance — 2026-12-02

## Scope
Workflow 5 acceptance pass for the existing simulation-only booking lifecycle. No new booking statuses, eligibility policy, backend, database, payment processing, or production dispute-resolution capability was introduced.

## Verified existing transitions
- Participant cancellation requires a reason of at least five non-whitespace characters; the reason is retained in booking history.
- Cancellation uses the shared `updateBooking` path, which records shared activity and notifies the counterpart.
- Provider completion declaration is permitted only for a `Confirmed` booking and moves it to `Completion awaiting hirer`.
- Hirer confirmation is permitted only from `Completion awaiting hirer` and moves it to `Completed`.
- Hirer issue reporting is permitted only during `Completion awaiting hirer`; it changes the booking to `Issue raised` and creates a linked `DisputeCase`.
- Participant-reported payment entries remain independent of booking completion and are not verified or processed by LOHYRA.

## Correction
Extracted completion-issue recording into `src/lib/simulation/booking-issues.ts` and made it an atomic, state-checked transition. The helper validates the current booking status and Hirer ownership inside the state updater, preventing a repeated/stale submission from creating duplicate cases, notices, or activity entries after the first issue transition. Case, booking status, counterpart notice, and activity are updated together.

## Regression coverage added
`src/lib/simulation/booking-issues.test.ts` covers successful linked case creation, repeated submission rejection, wrong-Hirer rejection, invalid booking status, and insufficient description length.

## Verification
- TypeScript `transpileModule` syntax checks passed for the changed TSX file, new helper, and new test file: zero syntax diagnostics.
- Automated Vitest execution remains unavailable: the project-local `node_modules/vitest` directory is incomplete and contains no runnable CLI.
- Full project type-check, production build, and browser QA remain pending. No claim of runtime acceptance is made.

## Boundaries
Admin case status labels remain simulation-only moderation notes. An issue case is not a guaranteed investigation, adjudication, or resolution. No platform penalty or new cancellation eligibility rule was added.

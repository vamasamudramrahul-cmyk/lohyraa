# Review Reciprocal Submission, Blind Visibility & Moderation Acceptance

Date: 2026-12-02

## Scope

Harden the existing Provider/Hirer review workflow without adding public reputation scores, publication rules, appeal policy, or new persistence.

## Implementation

- Extracted review submission into `src/lib/simulation/review-workflow.ts` so the state transition validates the latest state atomically.
- Submission requires a completed booking, an actual booking participant, the correct counterpart as subject, a 1–5 integer rating, 5–1000 characters of trimmed text, and a unique review ID.
- Duplicate author submissions for the same booking are rejected against the current state.
- Reciprocal review pairing is explicit: neither participant's review is returned as a visible pair until both participants have submitted matching author/subject records for that booking.
- Reporting is accepted only from the review subject, after reciprocal submission, for a completed booking, and only once. The report is recorded as Open; it does not automatically hide, remove, or publish the review.
- Existing Admin moderation statuses and action history remain unchanged. Publication thresholds and appeal rules remain unresolved and are not inferred.

## Regression coverage added

`src/lib/simulation/review-workflow.test.ts` covers valid submission, duplicate/unauthorised/invalid submissions, reciprocal blind visibility, and one-time post-reveal reporting.

## Verification

- TypeScript `transpileModule` syntax diagnostics: zero errors across the two new/changed TypeScript modules and the review workspace component.
- Vitest was not run: `node_modules/.bin/vitest` is unavailable in this working copy.
- Full project type-check/build/browser QA remain pending; `tsc`, `next` and `vitest` project-local executables are absent.
- No runtime test success is claimed.

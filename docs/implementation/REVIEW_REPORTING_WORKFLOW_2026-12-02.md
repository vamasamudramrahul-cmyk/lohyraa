# Review Reporting Workflow — 2 December 2026

## Scope
Implemented participant reporting for submitted review content, following PRO-25 and HIR-16, and connected reports to the existing ADM-13 moderation queue.

## Behaviour
- A participant can report the other participant's review only after reciprocal submission has revealed both reviews.
- The review subject is the only participant permitted to report that review; authors cannot report their own review through this control.
- The report requires one reason: Abusive or harassing, Threatening content, Personal information, Irrelevant or misleading, or Other concern.
- The report is stored on the existing review record with reporter ID, reason, timestamp and Open/Reviewed status.
- Admin sees the report metadata in ADM-13 and can mark the report reviewed; this action is recorded in the existing Admin action history.
- Existing review records remain compatible because all added fields are optional.

## Boundaries
- Reporting does not automatically hide, remove or publish a review.
- No appeal workflow, automated content judgement, account restriction or external enforcement is implied.
- Existing blind-feedback visibility is unchanged; the report control appears only after both participants submit.
- The existing local simulation store is retained. No database, backend or new persistence system was added.

## Verification
- TypeScript transpilation completed with zero diagnostics for `src/lib/simulation/types.ts`, `src/components/reviews/review-workspace.tsx` and `src/app/admin/page.tsx`.
- Full project type-check, Next.js build, Vitest and browser interaction tests remain unverified because the local dependency installation is incomplete.

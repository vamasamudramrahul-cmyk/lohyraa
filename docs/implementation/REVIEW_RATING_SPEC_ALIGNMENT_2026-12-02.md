# Review Rating Specification Alignment — 2026-12-02

## Scope
Align the shared Provider/Hirer blind-review implementation with the approved review requirements in `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0`.

## Source-backed requirement
- HIR-16 explicitly specifies a 1–5 star rating and optional written text after a completed booking.
- PRO-25 specifies provider rating/review submission after a completed booking and individual-feedback privacy.
- The global workflow requires both parties' individual feedback to remain blind; Admin may inspect both sides.
- ADM-13 supports review moderation. Public publication thresholds and appeal rules remain pending and are not inferred here.

## Changes
- Added an optional `rating` field to `ReviewRecord` to preserve compatibility with legacy stored records.
- New review submissions require an integer rating from 1 through 5 and written feedback of 5–1000 characters.
- Rating and text are revealed together only after both participants submit for the completed booking.
- Admin moderation view displays the submitted rating alongside the written feedback.
- Legacy records without a valid rating remain readable and are labelled as not recorded; no rating is fabricated.
- Public profile publication remains unchanged and is not triggered by the Admin `Visible` moderation state.

## Constraints retained
- Browser-local simulation only; no database or backend.
- No public aggregate/reputation score.
- No publication threshold, appeal workflow, edit window or report-reason taxonomy invented.

## Verification
- Source-level syntax/transpilation checks are recorded separately after execution.
- Full Next.js build, project-wide type-check, Vitest suite and browser QA remain pending until dependencies are available.

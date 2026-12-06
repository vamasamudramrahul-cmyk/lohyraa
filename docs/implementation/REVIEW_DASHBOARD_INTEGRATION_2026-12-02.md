# Review Visibility and Dashboard Integration

**Date:** 2026-12-02  
**Scope:** Provider and Hirer dashboard review summaries; public-profile review visibility boundary.

## Source-backed constraints

The Master Website Design Handoff states that both participants may submit private individual ratings and optional written feedback after completion. It also states that public provider review display is moderated and follows an approved privacy rule. The current implementation handoff does not define the moderation decision states or authorize automatic publication. Accordingly, this change does not publish reviews on public profiles and does not add a moderation workflow.

## Changes

- Provider and Hirer dashboards now derive a **Feedback received** count from the existing shared `state.reviews` records.
- A received review contributes to the count only when its booking is Completed and the reciprocal participant review also exists; this follows the blind-feedback reveal gate implemented in the shared ReviewWorkspace.
- Added direct navigation and quick actions to the role-specific Reviews & Feedback workspace.
- Updated the public profile Reviews tab to explain that public publication remains gated by blind submission and approved moderation requirements; it does not expose private review text.
- No ratings, weighted scores, reputation metric, public review list, moderation decision states, or additional persistence mechanism were introduced.

## Verification

- Source-level inspection confirms both dashboards read the existing SimulationProvider state and count only reciprocally submitted feedback for completed bookings.
- Source-level inspection confirms public profile review text remains undisplayed.
- Full build, TypeScript check, automated tests, and browser QA remain unverified because executable dependency shims are absent from the partial `node_modules` installation.

# LOHYRA — Dashboard Unread Message Count Correction

**Date:** 2 December 2026  
**Scope:** Provider and Hirer dashboard selectors and Provider dashboard summary card.

## Change

- Provider and Hirer unread-message counts now include both booking-linked and application-linked conversations.
- Messages are counted only when they belong to a booking/application visible to the active persona, were sent by the other participant, and do not list that persona in `readBy`.
- Legacy messages without `senderId` remain compatible through the existing sender-name fallback.
- Provider dashboard now displays the same unread-message count already shown on the Hirer dashboard.

## Boundaries preserved

- Uses the existing `SimulationState`, `Message` records, and `readBy` field.
- No new state, persistence, message delivery, notification service, database, API, or role flow.
- Admin remains outside participant unread counts.
- Existing booking/application ownership filtering remains the basis for message visibility.

## Verification

- Focused executable selector checks passed for Provider application unread messages, Hirer application unread messages, outgoing-message exclusion, and read-message exclusion for both application and booking threads.
- TypeScript `transpileModule` syntax checks passed for the changed selector and Provider dashboard TSX.
- Full project type-check, Next.js build, Vitest suite, and browser QA remain pending because project-local dependencies are incomplete; this change does not claim those checks.

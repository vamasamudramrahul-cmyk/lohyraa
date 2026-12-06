# Cross-module unread summary regression coverage — 2026-12-02

## Scope
Added focused regression tests for the shared Provider and Hirer dashboard unread-message selectors.

## Covered cases
- Incoming unread messages linked to the active Provider's booking and application are counted.
- Messages already read by the active participant are excluded.
- Messages sent by the active participant are excluded.
- Messages linked to another participant's booking are excluded.
- Hirer counts are limited to that Hirer's own booking and requirement/application relationships.
- Legacy messages without `senderId` continue to use the sender-name fallback.

## Implementation boundary
Tests only; no production selectors, shared state, schemas, routes, business rules, persistence, or persona behavior were changed.

## Verification
- Test source added; execution could not be completed because the project-local `vitest` executable is absent from `node_modules/.bin`.
- Full build, project-wide type-check, complete Vitest suite, and browser QA remain pending until dependencies are restored.

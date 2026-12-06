# Notification Read-State & Navigation Acceptance — 2026-12-02

## Scope
Workflow 7 cross-module acceptance: recipient-specific notification visibility, read-state changes, unread summary, and navigation between notifications and the active persona workspace.

## Changes
- Added pure `markNoticeRead` and `markAllNoticesRead` helpers in `src/lib/simulation/scope.ts`.
- Both helpers require an active persona ID and mutate only records addressed to that persona; an absent persona leaves the original array unchanged.
- Updated `NotificationsDemo` with an unread count, per-item mark-read action, mark-all-read action, and role-appropriate links to the Provider dashboard, Hirer dashboard, or Admin control centre.
- Added a persistent Notifications navigation link to the shared `SimulationShell`.
- Added focused tests for single-record read state, bulk read state, recipient isolation, and missing-persona handling.

## Preserved constraints
- Existing recipient IDs and shared simulation state remain authoritative.
- No new notification delivery channel, timestamps, broadcast composer, push/email integration, or backend was added.
- Admin's existing all-recipient notification inventory remains in the Admin control centre; participant notification view remains recipient-scoped.
- Existing dashboard unread counts continue to derive from the same `notices` records.

## Verification
- TypeScript `transpileModule` syntax checks passed for all four changed TypeScript/TSX files with zero diagnostics.
- Vitest, full project type-check, production build, and browser QA were not run; the corresponding local executables are unavailable in this working tree.

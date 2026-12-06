# Communication Foundation Integration — 2026-12-02

## Scope
Integrated application and booking conversations through the existing shared `SimulationProvider` and localStorage state. No database, backend, external delivery, authentication, or second state system was introduced.

## Implemented
- Extended `Message` to support either a booking or application conversation, sender identity, read-by participant IDs, and optional attachment metadata/data URL.
- Added `MessageReport` records with reporter, reported participant, reason, timestamp, and review status.
- Added state normalization for message reports so existing saved v1 demo states remain readable.
- Reworked the conversation screen to list only the active participant's booking/application threads; Admin remains read-only.
- Added local text messaging and recipient-specific in-app notification creation.
- Added participant read marking and per-message read/sent indication.
- Added image and PDF attachment support, limited to 2 MB per file, stored as data URLs in browser localStorage.
- Added participant message reporting and an Admin demonstration review queue.
- Added sender identity to the existing seeded message so the report action can identify its author.

## Constraints and caveats
- All conversations, notices, attachments, and reports are local fictional simulation records; nothing is delivered externally.
- Attachments are limited to image/PDF and 2 MB to reduce localStorage pressure. Browser storage quotas can still vary; this is not a document-storage service.
- The implementation does not claim secure messaging, encryption, malware scanning, real moderation, or operational incident response.
- Existing legacy messages without sender IDs remain visible but cannot be reported against a resolved participant identity.
- Application and booking messages remain separate threads; no automatic conversion or merging is performed.

## Files changed
- `src/lib/simulation/types.ts`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/seed.ts`
- `src/components/simulation/conversations.tsx`
- `src/app/admin/page.tsx`

## Verification
- `git diff --check` passed.
- Full TypeScript check, Next.js build, automated tests, and browser interaction tests were not run: local `node_modules/.bin/tsc`, `next`, and `vitest` executables are absent.

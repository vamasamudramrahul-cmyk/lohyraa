# Phase 1 — Browser-local persistence reliability

**Date:** 04 December 2026  
**Status:** Source change complete; official runtime acceptance remains blocked by incomplete dependencies.

## Change

The simulation store now tracks browser-local persistence as `checking`, `available`, or `unavailable`. A shared root-level notice is displayed when local storage cannot be read or written. The notice explains that changes may exist only for the current page session and that the demo has no server database.

Storage JSON parsing and serialization are isolated in `src/lib/simulation/storage.ts`. Read and write failures return explicit outcomes rather than being silently swallowed. Access to the `window.localStorage` property itself is also guarded because restricted browser contexts may throw before `getItem` or `setItem` is called.

The simulation state update path now uses a synchronized state ref so that sequential updates are based on the latest in-memory state rather than a potentially stale React state updater closure. Reset and cross-tab storage events synchronize the same ref.

## Files

- `src/lib/simulation/storage.ts`
- `src/lib/simulation/storage.test.ts`
- `src/lib/simulation/store.tsx`
- `src/components/simulation/persistence-notice.tsx`
- `src/app/layout.tsx`

## Scope preservation

No database, backend, authentication, external messaging, payment processing, or production access control was added. The root Provider/Hirer/Admin persona chooser and simulation-only architecture remain unchanged.

## Validation

- TypeScript/TSX syntax transpilation: 99 files, zero syntax diagnostics.
- Isolated storage assertions: 6 passed, covering successful reads, access failures, malformed JSON, successful writes, serialization, and write failures.
- Official Vitest suite: not run; local dependency installation remains incomplete.
- Full TypeScript check: blocked by missing type definitions (`aria-query`, `estree`, `json-schema`, `json5`, `node`, `react`, `react-dom`).
- Next.js production build and browser acceptance: not run.

## Acceptance still required

Run the official test suite, full type-check, production build, and browser tests in a network-capable environment with dependencies restored from the unchanged lockfile. Specifically verify reload persistence, storage-disabled mode, quota failure, reset behavior, and cross-tab synchronization.

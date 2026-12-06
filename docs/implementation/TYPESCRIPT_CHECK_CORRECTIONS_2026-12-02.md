# TypeScript Check Corrections — 2026-12-02

## User-reported result

The user's Windows run of `npx tsc --noEmit` reported seven TS18048 diagnostics in two files:

- `src/components/hirer/provider-details.tsx`: five accesses to `profile` after a filter that TypeScript did not treat as a narrowing predicate.
- `src/lib/simulation/store.tsx`: two comparisons of optional `item.rating` values against numeric bounds.

## Corrections

1. Added an explicit type predicate to the provider-profile filtering step. Only entries with a defined profile, `visibility === "Visible"`, and at least one available service are included in the rendered provider list.
2. Added `typeof item.rating === "number"` before integer and range validation in persisted review normalization. Invalid or absent ratings continue to normalize to `undefined`.

No new feature, workflow, data field, or business rule was introduced.

## Verification status

- Source changes applied to both reported files.
- A local `npx tsc --noEmit` attempt in the assistant's working copy could not start a project check because its `node_modules` contains incomplete type packages (`aria-query`, `estree`, `json-schema`, `json5`, `node`, `react`, and `react-dom`).
- The user should rerun `npx tsc --noEmit` in the Windows project after replacing these files with this updated archive. A clean result is not claimed yet.
- Existing user-reported Vitest result remains 44/44 passing; these two changes have not yet been rerun through Vitest in the user's environment.

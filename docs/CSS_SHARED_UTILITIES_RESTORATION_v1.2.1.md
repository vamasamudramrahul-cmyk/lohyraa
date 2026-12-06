# LOHYRA v1.2.1 — Shared Global CSS Utility Restoration

**Project:** LOHYRA — Hyperlocal Gig Economy for Women  
**Correction:** Restore shared global CSS utilities removed during v1.2 homepage visual integration  
**Scope:** CSS-only regression correction

## Change made

Updated `src/app/globals.css` by restoring the pre-v1.2 shared utility definitions:

- `.shell`
- `.panel`
- `.btn-primary`
- `.btn-secondary`

Also restored the existing `.focus-ring:focus-visible` utility from the same previous global stylesheet to preserve its keyboard-focus treatment.

The restored definitions use the values from the supplied v1.1.1 integrated source. All existing `.lohyra-*` homepage rules remain in place. No React component, simulation logic, persona data, navigation, package dependency, or unrelated screen was changed.

## Existing screen reference inspection

The following files still reference the restored shared utilities and were checked against the restored selector definitions:

- `src/components/demo/role-landing.tsx`
- `src/components/booking/workspace.tsx`
- `src/components/simulation/safety.tsx`
- `src/components/simulation/notifications.tsx`
- `src/components/simulation/conversations.tsx`
- `src/app/admin/page.tsx`

This was a source-level compatibility inspection, not a rendered browser inspection.

## Verification

- ZIP integrity: passed.
- Source manifest: regenerated for all packaged files.
- Required shared CSS selectors: present.
- Existing `.lohyra-*` homepage selectors: retained.
- `npm test`: blocked. The available dependency tree is missing optional native package `@rollup/rollup-linux-x64-gnu`; direct Vitest invocation reports `MODULE_NOT_FOUND`.
- `npm run build`: blocked. Next.js attempted to download `@next/swc-linux-x64-gnu`, but registry access failed (`getaddrinfo EAI_AGAIN registry.npmjs.org`).
- Browser inspection: not performed because the Next.js runtime could not be started.

## Modified files

1. `src/app/globals.css` — restored shared utilities.
2. `docs/CSS_SHARED_UTILITIES_RESTORATION_v1.2.1.md` — this report.
3. `SOURCE_MANIFEST.sha256` — regenerated.

No other application files were modified.

# LOHYRA — Navigation Fix Change Manifest

**Project package version:** `1.3.0-bestjob-visual`  
**Delivery label:** Navigation fix v1.3.0  
**Date:** 2026-12-06

## Modified source files

All 19 changes convert internal application navigation from ordinary HTML anchors to Next.js `Link`, preserving route destinations, link text, styling, keys, aria attributes, and existing click handlers.

| File | Change |
|---|---|
| `src/components/booking/workspace.tsx` | Internal Provider/Hirer booking and reschedule links now use `Link`. |
| `src/components/brand.tsx` | Brand home navigation now uses `Link`; displayed brand text is unchanged (`LOHYRA.`). |
| `src/components/demo/demo-entry.tsx` | Footer home link uses `Link`; persona entry uses `useRouter().push()` instead of `location.assign()`. Existing role/persona selection and `selectPersona()` call are preserved. |
| `src/components/demo/role-landing.tsx` | Internal workspace links use `Link`; persona-mismatch redirect uses `useRouter().replace()` instead of `location.replace()`. |
| `src/components/hirer/dashboard.tsx` | Sidebar, dashboard cards, activity, and quick-action links use `Link`. |
| `src/components/hirer/provider-comparison.tsx` | Dashboard, provider details, and provider profile links use `Link`. |
| `src/components/hirer/provider-details.tsx` | Home/dashboard/provider discovery links use `Link`. |
| `src/components/hirer/requirement-create.tsx` | Dashboard, created requirement, and requirements links use `Link`. |
| `src/components/hirer/requirement-detail.tsx` | Requirements and booking-workspace links use `Link`. |
| `src/components/hirer/requirements.tsx` | Dashboard/admin/home, create, provider discovery, and requirement detail links use `Link`. |
| `src/components/provider/dashboard.tsx` | Sidebar, profile, requests, applications, and public profile links use `Link`. |
| `src/components/provider/profile-management.tsx` | Home and Provider dashboard links use `Link`. |
| `src/components/provider/public-profile.tsx` | Home and computed back-to-workspace links use `Link`. |
| `src/components/provider/requests.tsx` | Provider dashboard, requests, and applications links use `Link`; previously corrected hook ordering is retained. |
| `src/components/simulation/conversations.tsx` | Internal conversation-section links use `Link`; attachment data-URL download anchor intentionally remains native. |
| `src/components/simulation/notifications.tsx` | Safe notification destination and persona dashboard links use `Link`; existing mark-read handler is preserved. |
| `src/components/simulation/safety-centre.tsx` | Safety section links use `Link`. |
| `src/components/simulation/safety-information.tsx` | Internal safety resource links use `Link`. |
| `src/components/simulation/shell.tsx` | Switch-persona and notifications links use `Link`. |

## Added files

| File | Purpose |
|---|---|
| `docs/LOHYRA_NAVIGATION_AUDIT_AND_FIX_REPORT_v1.3.0_2026-12-06.md` | Audit evidence, root causes, corrections, test results, limitations, and preservation statement. |
| `docs/LOHYRA_NAVIGATION_FIX_CHANGE_MANIFEST_v1.3.0_2026-12-06.md` | This file; file-by-file change record. |

## Updated integrity manifest

| File | Change |
|---|---|
| `SOURCE_MANIFEST.sha256` | Regenerated SHA-256 entries for the packaged project files, including the navigation corrections and audit reports. |

## Unchanged / preserved

- `src/app/layout.tsx`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/storage.ts`
- Simulation storage key `lohyra.simulation.v1`
- `src/lib/simulation/seed.ts` and existing simulation domain logic
- Existing business workflows and validation
- Existing 23 test files
- `package.json` and `package-lock.json`
- Next.js App Router page inventory
- Existing UI structure, styles, and LOHYRA. branding

## Removed files

None.

## Delivery exclusions

The ZIP excludes `node_modules/`, `.next/`, `.dist/`, `coverage/`, `.git/`, `*.tsbuildinfo`, local `.env*` files, and temporary/cache artifacts. The package manifest and lockfile are retained so dependencies can be installed on the target platform.

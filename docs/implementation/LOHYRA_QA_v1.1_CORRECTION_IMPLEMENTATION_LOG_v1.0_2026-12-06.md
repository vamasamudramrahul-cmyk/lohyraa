# LOHYRA — QA v1.1 Correction Implementation Log

**Delivery:** Correction patch v1.0  
**Date:** 6 December 2026  
**Base:** Cumulative Phases 1–9 v1.1 Release Closure  
**Authority:** `LOHYRA_Complete_Browser_QA_Audit_v1.1.zip`

## Scope protection

This patch extends the existing Next.js App Router / React / TypeScript simulation MVP. It does not rebuild the application, add a database or backend, add authentication, create new screen IDs, or change the approved booking rules. The existing root Provider / Hirer / Admin persona chooser remains the entry point.

## Corrections implemented in source

| Finding / change | Source correction | Verification status |
|---|---|---|
| QA-PERSONA-001 | Provider dashboard waits for browser-state hydration before rendering the unavailable-persona state | Source corrected; browser retest pending |
| QA-PERSONA-002 | Hirer dashboard, requirements, requirement creation and provider-details views wait for hydration before showing persona-dependent content | Source corrected; browser retest pending |
| QA-HIRER-FORM-002 | Requirement form no longer exposes a transient persona warning while browser state is still restoring | Source corrected; browser retest pending |
| QA-PERSIST-001 | Provider profile fields, services, availability, skills and portfolio now persist to shared local simulation state on each edit; manual Save/Discard dependency removed | Source corrected; browser retest pending |
| QA-HIRER-POST-001 | Seeded requirements are created as Open (displayed as Ready to Match); persisted legacy Draft requirements migrate to Open; new requirements already use Open | Source corrected; browser retest pending |
| QA-SCOPE-001 / NAV-001 | `/explore`, `/how-it-works`, `/about`, `/help`, `/safety-trust` and duplicate `/demo` routes redirect to the root entry | Route source corrected; browser retest pending |
| NAV-002 | Removed Explore Marketplace from Provider navigation; retained Provider requirement discovery at `/provider/requests` | Source corrected; browser retest pending |
| NAV-004 | Provider owner preview now resolves the owner’s own hidden profile rather than treating it as a missing public record; public Hirer visibility rules remain enforced | Source corrected; browser retest pending |
| Booking-rule protection | Removed direct public-profile action that created a booking without the approved shortlisted-application proposal flow | Source corrected; workflow retest pending |
| CHG-001 | Investor route redirects to root; investor demo hub and unused Investor/discovery components removed; homepage Investor link and Investor-only copy removed | Source corrected; route/reference audit pending |
| CHG-003 | Shared brand component uses exactly `LOHYRA.` and removes alternate tagline from the logo lockup; homepage footer brand text corrected | Source corrected; visual audit pending |
| ADM-UX-001 | Admin modules now use a vertical sidebar at desktop widths and a horizontally scrollable compact navigation at narrow widths | Source corrected; responsive browser retest pending |
| ADM-UX-002 | Admin screen IDs are no longer rendered in navigation or selected-section headings | Source corrected; visual browser retest pending |
| ADM-FUNC-001 | Added minimal Admin notes for Users, Requirements, Applications and Bookings; added requirement close/reopen; added profile hide/restore; retained existing verification, message-report, case, safety and review actions; action history records these changes | Source corrected; full action retest pending |
| ADM history | Admin actions now appear in the Overview recent-activity list | Source corrected; browser retest pending |
| Messaging cleanup | Removed the repeated shared-shell simulation disclaimer and the duplicate homepage simulation badge; retained the single global simulation header and essential workflow warnings | Source corrected; visual retest pending |

## Requirements and booking semantics

- `Open` is the existing internal status used by Provider discovery and workflow rules. User-facing Hirer and Provider labels now describe it as **Ready to Match**.
- Legacy persisted `Draft` requirements are migrated to `Open` without changing IDs, owners or relationships.
- New requirements continue to be created as `Open`.
- Admin can close/reopen a requirement but cannot approve an application or bypass Provider/Hirer booking approval.
- Admin booking notes are informational only; Admin cannot confirm, reschedule or cancel participant bookings.
- Provider owner preview is distinct from public discovery. Hidden profiles remain absent from Hirer discovery.
- All changes continue to use browser-local shared simulation state.

## Additional regression coverage added

- `src/lib/simulation/store-migration.test.ts`: legacy Draft requirements migrate to Open.
- `src/lib/simulation/provider-profile.test.ts`: selected Provider owner can preview their own hidden profile.
- `src/components/provider/profile-management.autosave.test.tsx`: profile field edits persist without a manual Save click.

## Static checks completed in this environment

- ZIP integrity of the supplied base source archive: passed.
- `scripts/release-integrity-check.mjs`: passed — 49/49 App Router page files, 132/132 unique screen records, 7/7 approved exclusions. This remains a static inventory check, not browser acceptance.
- TypeScript/TSX syntax transpilation: passed — 117 source files, zero syntax diagnostics.
- Stale source-reference scan: no remaining `/explore`, `/workspace`, `/investor`, or Explore Marketplace navigation references in active `src` source.

## Checks not completed

A full dependency install did not complete in this environment. `npm ci` timed out, and an offline retry failed because the npm cache does not contain the required `zod` package. Therefore:
- Vitest suite not run here.
- Full `tsc --noEmit` not completed; it stops because installed type packages are incomplete.
- Next.js production build not run.
- Browser interaction and responsive QA not run.
- The red development “1 Issue” indicator (QA-DIAG-001) has not been diagnosed because the underlying browser diagnostic details were not included in the supplied source archive.

These are release gates, not passes. The package must be installed and tested on the user’s Windows environment before acceptance.

## Remaining work

1. Run `npm ci`, `npm test`, `npx tsc --noEmit`, `npm run build`, and `npm run check:release-integrity` on Windows.
2. Browser-retest every corrected route and interaction.
3. Exercise all ten approved Admin sections and five restricted sections.
4. Verify local persistence after refresh and across personas.
5. Inspect the browser's red development issue details and resolve or classify it.
6. Complete responsive QA and booking end-to-end regression.
7. Preserve the unresolved 125-versus-126 active-screen authority discrepancy; do not invent a screen ID.

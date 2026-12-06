# LOHYRA v1.3.0 — BestJob-inspired visual update

## Source baseline

This release is based on `LOHYRA_Simulation_MVP_v1.2.1_Shared_CSS_Utilities_Restored`, whose archive retains the original project root name `LOHYRA_Simulation_MVP_v1.1.1_Integrated`.

## Design direction transferred

The supplied BestJob Framer website was used as a visual reference, not as application code. The update transfers its broad visual language to LOHYRA:

- forest-green and muted teal palette with a light neutral canvas and lime accent;
- Hanken Grotesk / Reddit Sans typography;
- clean editorial hierarchy and generous whitespace;
- restrained borders, rounded surfaces and compact action buttons;
- consistent form, focus and card treatments across the existing app;
- responsive adjustments for the existing LOHYRA homepage.

## Files changed

- `src/app/globals.css` — updated theme tokens and added shared BestJob-inspired visual overrides.
- `public/fonts/` — added the font files used by the new theme.
- `package.json` — version set to `1.3.0-bestjob-visual`.
- `docs/BESTJOB_VISUAL_UPDATE_v1.3.0.md` — this release note.
- `SOURCE_MANIFEST.sha256` — regenerated for this package.

## Preserved

No React component, route, simulation store, seed data, persona, business rule, workflow, or persistence behavior was intentionally changed. The app remains simulation-only. Fictional personas and demo records are not real users or transactions. No real authentication, payments, message delivery, identity verification, emergency dispatch, or persistent production database is provided.

## Verification status

- Source archive extraction and file review: completed.
- CSS/font asset inclusion and source-manifest generation: completed.
- Automated tests and production build: **not verified in this environment**. Dependency installation did not complete within the available execution window, and Vitest was therefore unavailable. Run `npm ci`, `npm test`, and `npm run build` in the project environment before deployment.
- Full route-by-route visual QA: pending.

This is a visual-system update, not a claim that every route has received bespoke page redesign or that production QA is complete.

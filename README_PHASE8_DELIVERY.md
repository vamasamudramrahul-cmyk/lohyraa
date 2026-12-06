# Phase 8 delivery

This is the cumulative LOHYRA simulation MVP package containing Phases 1–8.

Phase 8 adds the Admin moderation evidence queue, Admin demo-persona UI boundary, guarded local review transitions, and an expanded fictional Investor demo snapshot. It preserves the existing application, shared simulation state, browser-local persistence, persona selector and all simulation-only exclusions.

A test-fixture correction is documented in `docs/implementation/LOHYRA_Phase8_TypeScript_Fixture_Correction_v1.0_2026-12-05.md`. It aligns the Admin moderation test attachment metadata with the canonical normalized attachment type (`image` or `application/pdf`); no runtime code was changed.

Read `docs/implementation/LOHYRA_Phase8_Admin_Moderator_Investor_Delivery_v1.0_2026-12-05.md` and complete `docs/implementation/PHASE8_ADMIN_MODERATOR_INVESTOR_ACCEPTANCE_v1.0.csv`.

Run `npm ci`, `npm test`, `npx tsc --noEmit`, and `npm run build` from this project directory. Phase 8 automated acceptance remains pending until the corrected full-project TypeScript check and full suite are confirmed.

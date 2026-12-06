# LOHYRA Combined Functionality Upgrade — Phases 1–4 v1.0

This package contains the existing LOHYRA Simulation MVP plus accepted Phase 1–3 work, the Phase 3 verification correction, Phase 4 Hirer workspace and requirements implementation, the source workbooks, screen traceability, Phase 0 audit artifacts, and implementation/acceptance documentation.

## Start

```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
npm run dev
```

## Current status

- Phase 1–3: automated desktop checks accepted (89 tests passed in v1.4; TypeScript and 49-route build passed in the user's prior run).
- Phase 4: implementation delivered; expected cumulative suite is 95 tests across 18 files. Phase 4 full tests, typecheck, build, and browser acceptance must be run from the extracted package before acceptance.
- All data/actions remain fictional and browser-local. No database or real external service integrations are included.

See `docs/implementation/PHASE4_HIRER_WORKSPACE_REQUIREMENTS_v1.0.md` and `docs/implementation/PHASE4_BROWSER_ACCEPTANCE_CHECKLIST_v1.0.csv`.

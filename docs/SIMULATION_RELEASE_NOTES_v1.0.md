# LOHYRA Simulation MVP v1.0 — Release Notes

## Delivered
- Replaced session/API-based demo entry with fictional persona selection stored in browser-managed simulation state.
- Added simulated admin moderator persona and moderation queue.
- Added a central demo control hub and investor overview.
- Added local state for requirements, applications, bookings, messages, notifications and safety records.
- Connected requirement creation, provider applications, direct booking requests, proposal versioning, simulated mutual approval, cancellation, rescheduling, completion and reviews.
- Added local conversation and notification actions.
- Added trusted-contact, manual check-in and incident-record demonstrations.
- Removed the previous backend API routes, server implementation, PostgreSQL adapter draft and database-oriented backend tests from this simulation release.
- Added simulation scope, coordination plan and browser testing checklist.

## Validation actually performed
- TypeScript/TSX transpilation syntax check: 73 source files, zero syntax diagnostics.
- Local `@/` import-path scan: zero unresolved aliases.
- Source inspection: no Node modules were installed; dependency-backed Vitest, Next build and browser automation were not run.

## Limitations
- Browser localStorage is demonstration state, not database persistence.
- Data does not synchronize across devices/browsers.
- All personas and business activity are fictional.
- Admin is a simulated UI only.
- No paid APIs or external services are required.

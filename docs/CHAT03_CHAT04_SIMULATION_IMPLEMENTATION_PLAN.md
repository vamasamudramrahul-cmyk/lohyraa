# CHAT 03 + CHAT 04 — Simulation-first implementation plan

**Authority:** CHAT 00 final scope change, 27 November 2026  
**Delivery:** LOHYRA Simulation MVP v1.1

## Decision
Both frontend and backend implementation work is consolidated into one Next.js simulation-only application. CHAT 04's database-bound and API application-layer code is not part of this release. No database, migration, role, RLS, connection-pool or database integration work is authorized for the current investor demonstration.

## Ownership
- CHAT 03 owns the integrated frontend source, interaction design, browser-managed simulation state, routes, accessibility and investor journeys.
- CHAT 04 supports the simulation architecture by reviewing workflow rules, seeded demo scenarios, edge cases and API-independent domain behavior. CHAT 04 must not restart PostgreSQL or database work.
- CHAT 00 retains final scope and change approval.

## Runtime model
- Fictional persona catalogue: 12 providers, 6 hirers, one explicitly simulated moderator.
- Browser-managed state using localStorage where available, with seed data fallback.
- No real authentication/session issuer, backend API dependency, external connector, paid service or mandatory API.
- Reset demo returns the browser state to the fictional seed data.

## Journey integration order
1. Persona selection and role-specific workspace.
2. Provider discovery and public profile.
3. Hirer requirement creation, provider application, applicant selection and linked booking creation.
4. Direct booking request and proposal versions.
5. Mutual approval demonstration using explicit counterpart simulation.
6. Rescheduling and cancellation.
7. Provider completion declaration, hirer confirmation/issue and review.
8. Local conversation and simulated notifications.
9. Trusted contacts, manual check-ins and incident records.
10. Admin moderation queue demonstration.
11. Investor overview and demo reset.

## Transparency
Every simulated operation is local. Counterpart approval is not an independent authorization. There is no persistence guarantee, cross-device synchronization, real-time messaging, actual notification delivery, identity verification, payment processing, emergency dispatch or production security claim.

## Audit corrections in v1.1\n- Provider catalogue and route profile identity unified.\n- Application selection creates a linked booking.\n- Booking participant checks and state transition guards added.\n- Profile reports enter the shared local moderation queue.\n- Conversation views are participant-filtered; moderator view is read-only.\n- Remaining informational routes are explicitly labelled and excluded from the guided walkthrough.\n\n## Release gates
- Source syntax transpilation check.
- Import-path check.
- Manual browser journey checklist.
- Dependency-backed test/build and browser testing after dependencies are available.

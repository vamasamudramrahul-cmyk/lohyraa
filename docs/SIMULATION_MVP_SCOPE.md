# LOHYRA Simulation-only MVP Scope

**Authority:** CHAT 00 final scope change, 27 November 2026.

## In scope
- Fictional provider, hirer and demo moderator personas.
- Local browser-managed state and seed data.
- Provider discovery and profile viewing.
- Hirer requirement creation and provider applications.
- Booking proposal versioning, counterpart approval simulation, cancellation and rescheduling.
- Provider completion declaration, hirer completion confirmation and review simulation.
- Local conversations and simulated notifications.
- Fictional trusted contacts, manual check-ins and incident records.
- Moderation queue demonstration and investor overview.

## Out of scope
- PostgreSQL, database migrations, RLS, database roles, database validation, database integration.
- Real authentication, OTP, identity verification or background checks.
- Payment gateway, wallet, escrow, platform-managed payout or payment verification.
- Real-time messaging or external email/SMS/push delivery.
- Emergency dispatch, live tracking or guaranteed safety response.
- Paid APIs, subscriptions or mandatory external services.

## Transparency rules
All screens must label fictional records and simulated actions. No interface may imply that a real service was booked, payment processed, person verified, message delivered or emergency response dispatched. Browser localStorage is demonstration state, not durable backend persistence.

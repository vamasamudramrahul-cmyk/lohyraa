# Booking-linked issue cases — 2026-12-02

## Scope
Implemented the next booking lifecycle slice within the existing simulation-only architecture. No database, backend, external case-management service, real dispute resolution, or production access control was introduced.

## Changes
- Added the `DisputeCase` shared data contract and `disputeCases` collection to `SimulationState`.
- Added backward-compatible localStorage normalization; older saved states receive the empty seeded collection.
- When a Hirer raises an issue during completion review, the booking changes to `Issue raised` and a structured case is created atomically.
- Each case retains its booking ID, opener, respondent, category, description, status, and timestamps.
- The Provider receives a recipient-specific notification; a shared activity event is recorded.
- Booking workspace displays issue records linked to the selected booking.
- Admin demonstration page lists structured booking issue cases and supports simulated status labels: Open, Under review, Resolved, Closed.

## Boundaries
Case status updates are demo moderation notes only. They do not represent a real investigation, adjudication, guarantee, or dispute-resolution service. Cases are not silently converted into generic safety records. No external parties are contacted.

## Verification
Source-level inspection completed. Automated build, TypeScript and Vitest checks remain unverified because `node_modules/.bin` is absent in this working copy.

# Shared Simulation Foundation Integration — 2 December 2026

## Scope completed

This milestone implements the first shared-state integration slice following the cross-module audit. It does not claim completion of all modules or all 126 active screens.

### Architecture preserved

- Existing Next.js application and `SimulationProvider` remain the sole application state provider.
- Existing `lohyra.simulation.v1` localStorage key remains unchanged.
- Browser localStorage persistence and in-memory fallback remain unchanged.
- No database, API, backend, production authentication, external service, or second state system was introduced.
- Existing seed personas, requirement/application/booking IDs, and the Provider/Hirer/Admin selector remain unchanged.
- Older version-1 browser records are normalized with empty `providerProfiles` and `activity` arrays when those fields are absent.

### Shared contracts added

- `ProviderService`: independently represented service name, category, description, price, price type, work mode, and availability.
- `ProviderProfile`: provider ownership, display name, bio, service area, visibility, service collection, and update timestamp.
- `ActivityEvent`: actor ownership, event kind, title/detail, timestamp, and related record ID.

### Shared selectors added

- `getProviderProfile` resolves a saved provider profile or projects the existing fictional catalogue profile as an initial editable draft.
- `getProviderDashboardSummary` derives provider metrics from open requirements, owned applications, bookings, saved profile visibility, and recipient-scoped notices.
- `getHirerDashboardSummary` derives hirer metrics from owned requirements, related applications/bookings, booking messages, and recipient-scoped notices.
- `getPublicProviderProfile` projects the shared provider profile into the public profile view and respects an explicitly saved Hidden visibility setting.

### Connected behavior

- Provider profile and service changes are saved through the existing shared store and browser persistence.
- The public profile view reads the shared profile projection rather than only the static catalogue record.
- Provider and Hirer dashboard metric cards now use active-persona-scoped shared-state selectors instead of fixed metric fixtures.
- Dashboard activity reads shared activity events, with a limited seed-record projection so existing demo applications/requirements are represented before new actions occur.
- Creating a requirement and submitting an application now add shared activity events while preserving existing notice behavior.

## Files changed

- `src/lib/simulation/types.ts`
- `src/lib/simulation/seed.ts`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/selectors.ts` (new)
- `src/components/provider/profile-management.tsx`
- `src/components/provider/public-profile.tsx`
- `src/components/provider/dashboard.tsx`
- `src/components/hirer/dashboard.tsx`

## Known limitations / next work

- Provider discovery/search still needs to consume the shared provider-profile projection consistently; this milestone updates the public profile view but does not complete discovery synchronization.
- Provider service editor supports adding services and toggling availability; full price/work-mode editing and approved service-category constraints need a subsequent UI pass.
- Activity events currently cover requirement creation and application submission only. Booking, messaging, review, safety and moderation events are not yet unified.
- The Hirer unread-message summary is a simple booking-message count and does not yet have message read-state semantics.
- Provider earnings/payment summaries, structured payment records, notification read lifecycle, application conversation threads, and structured safety/admin entities remain outstanding.
- This is not a production service, and all data remains fictional and browser-local.

## Validation

- TypeScript syntax transpilation passed for all eight changed TypeScript/TSX files.
- Full `tsc --noEmit` could not complete because the current partial dependency tree is missing multiple required type packages, including React and Node types and transitive definitions.
- Next.js build and Vitest suite remain unverified; the local dependency installation is incomplete.
- No browser end-to-end test was run.
- No ZIP was created at this intermediate milestone.

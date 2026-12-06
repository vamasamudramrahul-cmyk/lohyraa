# Hirer Provider Comparison Integration — 2026-12-02

## Scope
Replaced the static `/hirer/compare` DemoModule placeholder with a shared-state-driven comparison experience. The route is implemented as a client component and reuses the existing `SimulationProvider`, `DEMO_PROVIDERS`, and `getProviderProfile` selector.

## Behaviour
- Lists only providers whose saved profile visibility is `Visible`.
- Lists only currently available services from each saved profile.
- Allows selection of at most two providers; selection can be removed or cleared.
- Renders a side-by-side comparison for locality, category, illustrative experience, seeded languages/skills, work modes, and available services.
- Links to the existing provider public-profile route.
- Shows an explicit empty state when no provider has made a profile visible and at least one service available.
- Does not persist a favourites/saved-provider collection or introduce a new state store.

## Data and privacy
Provider visibility and service availability are sourced from the existing shared profile selector. Experience, languages, and skills remain illustrative seeded demo attributes from `DEMO_PROVIDERS`; they are labelled as demo information. Hidden profiles are not shown.

## Constraints preserved
- Maximum two providers, matching the approved comparison limit.
- No HIR-05 favourites functionality.
- No database, API, authentication, or second persistence system.
- Existing `/explore` discovery route and provider public-profile route are not replaced.

## Verification
- Source-level inspection completed.
- Full TypeScript/Next.js build and browser interaction verification could not be run because project-local TypeScript/Next.js dependencies are missing.
- No claim of runtime success is made.

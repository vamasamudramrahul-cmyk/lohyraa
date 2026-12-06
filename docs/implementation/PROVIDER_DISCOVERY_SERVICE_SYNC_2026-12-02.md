# Provider Discovery & Service Editing Integration — 2026-12-02

## Scope

Connect the existing Provider profile/service editor, public provider profile, and Hirer discovery results through the existing shared `SimulationProvider` and browser-local `lohyra.simulation.v1` state. This milestone does not change routes, persona selection, booking rules, seed personas/record IDs, or the no-database architecture.

## Implemented

1. **Service editing is now field-level.** Each provider service can edit its name, one of the four approved categories, description, displayed price, price type (`Fixed`, `Starting from`, `Negotiable`), work mode, and independent availability.
2. **Service edits persist through shared state.** The existing Save actions write the complete provider profile through `saveProviderProfile`; the existing localStorage persistence path remains authoritative for this browser.
3. **Discovery now reads shared provider profiles.** `/explore` resolves each demo provider through `getProviderProfile`, projects the provider's saved name, service area and individual services, and applies category, text, price, availability, skill, and experience filters to those current records.
4. **Visibility is respected.** A saved profile explicitly marked `Hidden` is omitted from discovery. Unsaved seed profiles retain their existing discovery catalogue visibility; this avoids silently changing the seed experience for providers who have not edited/saved a profile.
5. **Public profile projection uses saved service data.** The profile's primary category/service/indicative price and service list now derive from the saved provider profile. Service descriptions, prices, modes and availability therefore stay aligned with the provider editor.

## Important behavior and limitations

- Discovery presents one result per provider service. Multiple services belonging to one provider can therefore appear as separate result cards; comparison remains provider-based and is limited to two distinct provider IDs.
- The existing demo catalogue still supplies experience and skill metadata; the current editor does not add profile fields for those attributes.
- Price filtering uses the first numeric amount in the saved price string. Negotiable or non-numeric prices resolve to zero for the numeric filter; the displayed label remains the provider-entered text.
- No weekly calendar, time-slot engine, real availability, verification, booking/payment integration, database, API, backend, or external service was added.
- The existing four-category constraint is preserved in the service editor.

## Files changed

- `src/components/provider/profile-management.tsx`
- `src/components/marketplace/discovery-page.tsx`
- `src/lib/simulation/selectors.ts`

## Validation

- Source-level review completed for the changed editor, discovery projection, and public profile selector.
- Next.js build, TypeScript check, automated tests, and browser interaction tests could not be run: the current partial `node_modules` tree does not contain the `next`, `tsc`, `vitest`, or `eslint` executables.
- No build/test success is claimed.
- Manifest regenerated and checksum verification performed separately after this note and the implementation log were saved.

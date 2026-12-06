# LOHYRA — Provider Visibility Propagation Fix

**Date:** 2 December 2026  
**Workflow:** Provider profile → discovery → provider details  
**Scope:** Correct the existing Hidden-by-default visibility rule without adding features or changing simulation architecture.

## Defect found

The seed state contains no saved provider profiles. `getProviderProfile` correctly supplies a fallback profile with `visibility: "Hidden"`, but the discovery page only rejected a profile when a saved record existed and was not Visible. Consequently, an unsaved/default-Hidden provider could still be listed. The public profile selector had the same conditional check, allowing a direct `/providers/[providerId]` URL to expose that default-Hidden profile.

## Correction

- Discovery now requires the resolved profile to exist and have `visibility === "Visible"` before listing any of its services.
- `getPublicProviderProfile` now applies the same explicit Visible requirement, protecting direct profile URLs as well as links from discovery.
- The Hirer provider-details component already required Visible plus at least one available service; that behaviour is unchanged.
- No changes to Provider persona selection, service editing, shared state, storage, routes, or booking rules.

## Regression coverage added

- Unsaved/default-Hidden profiles are not returned by the public profile selector.
- Explicitly saved Visible profiles remain publicly readable.
- Profiles switched to Hidden are no longer publicly readable.

## Verification limits

- Source-level review confirms the two public entry points now enforce the same visibility condition.
- The focused Vitest suite could not be executed because the project-local Vitest package/executable is absent.
- The project-local Next.js and TypeScript packages are also absent; full build, project type-check and browser QA remain pending.
- Manifest integrity is checked separately after this report is added.

## Acceptance note

This corrects the demonstrated visibility leak in the simulation UI. It is not production access control or backend authorization; the MVP remains a local browser simulation.

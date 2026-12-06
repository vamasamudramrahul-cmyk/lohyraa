# LOHYRA — Navigation Performance Audit & Correction Report

**Project:** LOHYRA simulation-only MVP  
**Source baseline:** Latest supplied `LOHYRA_Simulation_MVP` project backup, using its previously extracted project tree  
**Project package version:** `1.3.0-bestjob-visual`  
**Audit/fix date:** 2026-12-06  
**Status:** Source corrections implemented; static checks passed; browser/build/test execution partially blocked by the audit environment

## 1. Executive summary

The strongest confirmed cause of slow and inconsistent Provider/Hirer section navigation was the use of ordinary HTML `<a href>` elements for internal Next.js routes.

A full document navigation recreates the React application. Because `SimulationProvider` is mounted in the root App Router layout and restores the existing `lohyra.simulation.v1` value in a mount effect, a document reload repeats provider initialization and Local Storage restoration. The root layout itself is correctly placed; the avoidable reloads were caused by internal links bypassing Next.js client-side navigation.

The correction converts internal application links to `next/link` and changes the demo-entry/role-landing redirects to Next.js router navigation. The native download link for a locally stored message attachment remains an ordinary anchor because it is a download, not an application route.

No database, backend, API service, authentication, new persistence system, UI redesign, or business-rule change was introduced.

## 2. Source integrity and audit basis

The project tree used for the correction was the extracted `lohyra_audit_zipB` tree from the prior inspection of the supplied latest backup. Its existing `SOURCE_MANIFEST.sha256` was checked before edits: 250 of 254 listed files matched; the four mismatches were `package.json`, `package-lock.json`, `src/components/provider/requests.tsx`, and generated `tsconfig.tsbuildinfo`, consistent with the earlier recorded backup changes.

**Archive caveat:** the raw `/mnt/data/LOHYRA_Simulation_MVP.zip` file available during this run did not contain a readable ZIP central directory/end-of-archive record, so it could not be re-opened with standard ZIP readers. The corrected deliverable was therefore built from the already-extracted project tree, not by extracting that malformed raw archive again. The final deliverable ZIP itself is separately integrity-tested. If byte-for-byte confirmation against a newly uploaded raw backup is required, re-upload a valid source ZIP and compare its manifest.

The original extracted project contains the Next.js App Router source, React/TypeScript components, simulation domain logic, Local Storage helpers, package configuration/lockfile, tests, scripts, docs, public assets, and reference assets. `node_modules`, Next build output, caches, and TypeScript build metadata are not included in the delivery ZIP.

## 3. Confirmed root cause

### NAV-001 — Internal workspace links triggered full document navigation

**Status:** Confirmed from source  
**Severity:** High  
**Evidence:** Before correction, internal routes were linked with ordinary `<a href>` in Provider, Hirer, shared simulation, communication, booking, profile, notification, and safety components.

Affected examples included:
- Hirer Dashboard → My Requirements
- My Requirements → Hirer Dashboard
- Provider Dashboard → Provider Requests
- Provider Dashboard → Applications
- Provider Requests ↔ Applications
- Shared workspace navigation and related demo pages

A normal anchor to an internal route requests a new document. This bypasses the App Router's client-side navigation path.

**User-visible impact:** the application shell and React provider can be recreated; the restoration effect runs again; a temporary “Restoring…” state can appear; navigation incurs document-load work that is unnecessary for an in-app route change.

**Correction:** convert internal route anchors to Next.js `Link`. All internal anchors found by a TypeScript JSX AST scan were converted. The one remaining native anchor is the message-attachment data URL with a `download` attribute, which intentionally downloads a file.

### NAV-002 — Provider restoration repeated after document reload

**Status:** Confirmed mechanism; repeated reloads are attributable to NAV-001  
**Severity:** High  
**Evidence:**
- `src/app/layout.tsx` mounts `SimulationProvider` around the application.
- `src/lib/simulation/store.tsx` initializes `ready` to `false`.
- Its mount effect reads `lohyra.simulation.v1`, normalizes the stored simulation state, updates the state, sets persistence status, and then sets `ready` to `true`.

The root-level provider placement is appropriate. Client-side App Router navigation preserves the root layout across route transitions, so the provider should not need to remount for ordinary workspace navigation.

**Correction:** no change to the store/provider or storage key. Internal links now use client-side routing.

### NAV-003 — Demo entry used a full-page location assignment

**Status:** Confirmed from source  
**Severity:** Medium  
**Evidence:** `src/components/demo/demo-entry.tsx` called `location.assign()` after selecting a persona.

**Correction:** use `useRouter().push()` after `selectPersona()`. Persona selection and its existing synchronous Local Storage write remain unchanged. The root provider stays mounted during the route transition.

### NAV-004 — Role landing mismatch used a full-page redirect

**Status:** Confirmed from source  
**Severity:** Low/Medium  
**Evidence:** `src/components/demo/role-landing.tsx` called `location.replace("/")` when the restored persona did not match the requested role.

**Correction:** use `useRouter().replace("/")`. The existing role check and redirect destination are unchanged.

## 4. Other investigated areas

### Shared simulation state and Local Storage

Inspected:
- `src/app/layout.tsx`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/storage.ts`
- Existing storage and provider persistence/migration tests

Preserved:
- `SimulationProvider` at the root layout
- Storage key `lohyra.simulation.v1`
- Existing `SimulationState` shape and version
- Existing seed data and normalization/migration logic
- Existing cross-tab `storage` event handling
- Existing reset and update operations
- Existing persistence status behavior

No changes were made to the simulation store, storage helper, seed data, business workflows, or Local Storage schema.

A focused in-memory test of the existing storage helper passed for: missing-key fallback, write/read round trip, malformed JSON fallback, and storage-access/write exceptions. This is a helper-level test, not a real browser Local Storage acceptance test.

### React hooks

The Provider Requests component in the source tree already contains the previous correction: its `useMemo` hooks execute before the `if (!ready)` return. That correction was retained. No further hook-order change was needed.

### Loading/error boundaries

The inspected App Router tree has one root layout and no route-specific `loading.tsx` or `error.tsx` files. Existing component-level restoration states remain in place. No new loading/error UI was added because the confirmed navigation correction does not require it.

### Potential but unconfirmed performance risks

- Synchronous JSON serialization and Local Storage writes occur when simulation state is updated. This may matter for unusually large state, but source inspection does not establish it as the cause of ordinary route-navigation delay.
- Development-server compilation and RSC response time can affect first visits. They require browser/network timing evidence and were not measured here.
- Browser runtime exceptions and hydration behavior require a browser run. No browser acceptance test was available in this execution environment.

## 5. Files changed

The complete file-by-file list is in `LOHYRA_NAVIGATION_FIX_CHANGE_MANIFEST_v1.3.0_2026-12-06.md`.

In summary, 19 existing TSX files were modified to use Next.js client-side links for internal routes. Two of those files also replace full-document `location.assign` / `location.replace` with App Router `router.push` / `router.replace`.

No existing files were removed. Existing tests, seed data, workflows, store, Local Storage helper, root layout, package manifest, and package lockfile were not changed.

## 6. Verification results

| Check | Result | Evidence / limitation |
|---|---|---|
| TypeScript | **PASS** | `tsc --noEmit`, exit code 0, after corrections |
| Release integrity | **PASS** | 49/49 App Router pages; 132/132 unique screen records; 7/7 approved exclusions |
| Internal navigation static scan | **PASS** | No internal route anchors remain; one intentional attachment-download anchor remains |
| Local Storage helper checks | **PASS** | In-memory checks for fallback, round trip, malformed JSON, blocked storage |
| Existing automated test suite | **BLOCKED** | Vitest cannot load `@rollup/rollup-linux-x64-gnu`; archived `node_modules` is Windows-oriented and Linux optional binary is absent |
| Production build | **BLOCKED** | Next.js Linux SWC binary is absent; attempted download failed because registry network resolution was unavailable |
| Browser navigation/refresh/hydration | **NOT RUN** | No browser acceptance session was available |
| Real browser Local Storage persistence | **NOT RUN** | Browser-based persistence verification remains required |

The release-integrity script reports 49/49 route files and 132/132 screen records. It also reports 125 active screens after its seven approved exclusions and notes that some project notes cite 126. This pre-existing authority discrepancy was not changed by this navigation task.

The test and build failures are environment/tooling limitations, not passing results. The delivery excludes `node_modules` so the recipient can install dependencies for their own platform using the preserved lockfile.

## 7. Remaining verification recommended on the target machine

After extracting the ZIP on the development machine:

1. Run `npm ci`.
2. Run `npm test`.
3. Run `npx tsc --noEmit`.
4. Run `npm run check:release-integrity`.
5. Run `npm run build`.
6. Start the app with `npm run dev`.
7. In a browser, select a Provider persona and navigate Dashboard → Requests → Applications → Dashboard.
8. Select a Hirer persona and navigate Dashboard → My Requirements → Dashboard.
9. Confirm these transitions do not request a new HTML document and do not show the restoration state again.
10. Create/update a simulation record, refresh the browser, and verify the same record and persona restore from `lohyra.simulation.v1`.
11. Switch persona using the existing root selector and verify Provider, Hirer, and Admin still share the same simulation data.
12. Exercise existing requirement, application, booking, notification, profile, and reset workflows.

## 8. Scope and preservation statement

This correction is limited to navigation behavior. It preserves the simulation-only MVP, Next.js App Router, React/TypeScript architecture, root persona selector, Provider/Hirer/Admin personas, root SimulationProvider, shared browser-local state, seed data, business rules, existing screen inventory, and `LOHYRA.` branding.

No database, backend, authentication, payments, external persistence, or out-of-scope functionality was introduced.

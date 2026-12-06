# LOHYRA Phase 2 — Public Entry, Discovery & Information Routes

**Working baseline:** Phase 1 v1.5 (verified by the project owner on 4 December 2026)
**Increment:** Phase 2 working copy v1.0
**Status:** IN PROGRESS — discovery improvements implemented; approval-gated routes remain blocked; browser acceptance pending.

## 1. Phase 1 acceptance carried forward

The project owner ran the v1.5 working copy and confirmed:
- Vitest: 59 tests passed across 12 files.
- `npx tsc --noEmit`: no errors.
- `npm run build`: successful; 49/49 static pages generated.

## 2. Scope and preservation

This increment begins Phase 2 without rebuilding the application. The existing Next.js App Router, `SimulationProvider`, browser-local simulation architecture and root Provider/Hirer/Admin persona selector are preserved.

The root `/` and `/demo` continue to render the existing `DemoEntry`. The persona chooser remains a simulation persona selector, not authentication. No authentication, database, backend, real transaction, messaging delivery or emergency-response capability was introduced.

## 3. Changes in this increment

### Discovery route (`/explore`)

- Extracted discovery filtering and sorting into a pure helper at `src/lib/simulation/discovery.ts` so the behaviour can be tested independently.
- Corrected price semantics: negotiable and depends-on-service prices are represented as unknown (`null`), not zero/free.
- Maximum listed-price filtering now excludes services whose price is unknown, and the UI explains this behaviour.
- Price sorting places known numeric prices first and unknown prices last.
- Search input is whitespace-trimmed and case-insensitive.
- Search, category, availability, experience and skill filters remain composable.
- Discovery now uses the provider profile's current experience and skill records when available, falling back to the existing demo catalogue metadata.
- Comparison selection is pruned when a provider no longer has a visible discovery listing.
- Added explicit labels, `aria-pressed` states, navigation labels, result announcements and clearer empty-state copy.
- Corrected public navigation links that previously pointed to nonexistent homepage fragments. Links now use the existing `/how-it-works` and `/safety-trust` routes.
- Clarified that displayed locality, price and availability are fictional demo information, not live offers or location tracking.

### Tests

Added `src/lib/simulation/discovery.test.ts` with five tests for price parsing, unknown-price handling, sorting, combined filters and whitespace-insensitive search.

## 4. Approval gates deliberately preserved

The following routes were not substantively redesigned because the source audit records unresolved owner approval/content dependencies:
- `/about` — PUB-05: full About content and visual handoff approval required.
- `/safety-trust` — PUB-07: public-facing scope, claims and visual handoff approval required.
- `/help` — PUB-08: FAQ content and exact support-form contract required.

PUB-02 Explore Services route ownership remains unresolved. `/explore` remains the existing provider discovery/results route and has not been repurposed. No new speculative route was created. The text-only Explore Services panel on `/how-it-works` remains unchanged pending the route decision.

## 5. Verification performed in this environment

- TypeScript transpile/syntax check of all three changed/new TypeScript files: zero transpile errors.
- Executed the pure discovery helper against five targeted runtime assertions: 5/5 passed.
- Full Vitest, project-wide type-check, Next.js production build and browser walkthrough were not run in this environment because dependencies are not installed here.
- The five new Vitest tests are therefore pending confirmation in the owner's desktop environment.

## 6. Owner verification commands

Run from the extracted `LOHYRA_Simulation_MVP` directory:

```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
```

Expected Vitest total: 64 tests across 13 test files, assuming all Phase 1 tests remain green.

Then browser-check `/`, `/demo`, `/explore`, `/how-it-works`, `/safety-trust`, `/about`, and `/help`. The last three should remain clearly identified as approval-gated placeholders; PUB-02 must not be linked to `/explore` as a new Explore Services destination.

## 7. Remaining Phase 2 exit criteria

Phase 2 is not complete until:
1. The five new tests pass in the full Vitest run.
2. TypeScript and production build pass.
3. Browser acceptance confirms the public navigation and discovery filters/comparison behaviour.
4. Project owner resolves PUB-02 route ownership.
5. Project owner supplies the required PUB-05, PUB-07 and PUB-08 approvals/content.
6. The approved information pages and navigation are implemented and verified.

The 125-vs-126 active Screen ID discrepancy remains a separate owner-authority issue and is not changed by this increment.

# LOHYRA — Phase 3 Provider Workspace Completion v1.0

**Date:** 4 December 2026  
**Baseline:** Cumulative Phase 1–3 v1.2 working copy (Phase 1–2 and earlier Phase 3 implementation retained).  
**Delivery:** Single consolidated Phase 3 implementation package.  
**Status:** Implementation scope consolidated; desktop and browser acceptance still required before Gate 3 can be marked accepted.

## 1. Scope completed in this delivery

The Phase 3 routes remain within the existing Next.js App Router and shared browser-local simulation store. No parallel Provider state system, database, backend, real authentication, production access control, payment processing, external message delivery or emergency-response integration was introduced.

| Provider route | Consolidated implementation |
|---|---|
| `/provider` | Existing Provider persona landing preserved. |
| `/provider/dashboard` | Active-Provider metrics, saved services, unread notices/messages, recent activity, public profile link and workspace quick actions retained and completed. Added a direct reschedule-proposal action. |
| `/provider/profile` | Workbook-backed profile, services, service modes/pricing vocabulary, service availability controls, location, language, skills, qualifications, portfolio text samples, save/discard validation and live profile preview. Added local profile-photo upload and admin-review state. |
| `/provider/requests` | Open requirement discovery and Provider-owned application submission retained. |
| `/provider/applications` | Dedicated Provider-owned application inbox with status filters and search retained. Applications remain distinct from bookings. |
| `/provider/bookings` | Shared booking lifecycle workspace retained and hardened. Form now loads the selected booking's current proposal rather than unrelated hard-coded defaults. |
| `/provider/reschedule` | Uses the exact same shared booking workspace and simulation state as bookings; proposal validation and navigation added. |
| `/provider/reviews` | Completed-booking-only reciprocal blind review flow retained; reviews remain hidden until both participants submit. |
| `/provider/conversations` | Shared local conversation view retained; duplicate/stale/foreign message reports are rejected. |
| `/provider/safety` | Provider-owned concern reporting and safety history shown together, with links to the shared Safety Centre resources. Records remain scoped to the active persona. |

## 2. Important functional changes

### Profile and visibility
- Profile-photo upload accepts JPG, PNG or WebP up to 500 KB and stores it only in the browser simulation.
- The photo must be saved and approved in the simulated Admin photo-review queue before the Provider can submit the profile for demo review.
- Admin photo review is available in `ADM-05`; profile demo review is available in `ADM-04`.
- A profile can be made visible only after both photo review and profile demo review are approved. Provider visibility remains a separate Provider-controlled setting.
- Public profile and discovery selectors enforce the same approval and visibility rules; a manually visible but unapproved profile is not exposed.
- Profile-photo and profile-review outcomes are explicitly fictional. No identity documents, bank details or other sensitive documents are collected or verified.
- Portfolio management remains text-only fictional samples. No external media moderation, permission verification or real-world credential verification is implied.

### Booking and rescheduling
- Reschedule forms initialise from the selected booking's current proposal.
- Shared proposal validation rejects invalid calendar dates, malformed times, end times that are not later than start times, and non-positive/non-finite prices.
- Application-originated booking proposals use the same date/time/price validation.
- Existing mutual approval and proposal-version semantics are preserved: both participants must approve the same current version; a new version resets both approvals; a previously confirmed proposal remains active while a change is pending.
- Existing cancellation, completion, issue escalation and participant-reported payment records remain in the shared booking workspace. Payment entries remain unverified reports, not processed payments.

### Communications and safety
- Conversation ownership remains tied to the active persona's bookings and applications.
- A participant cannot report their own message, report a message outside the selected visible thread, or create duplicate reports for the same message.
- Provider safety view shows only the active Provider's own safety records; shared Safety Centre routes remain the single underlying workflow.

## 3. Tests and source verification

- Current test inventory: **17 test files / 89 test cases**.
- New tests cover booking proposal validation and Provider demo photo/profile review lifecycle.
- Existing Provider profile tests now cover availability-range and skill-experience validation, plus public-profile approval gating.
- TypeScript/TSX syntax transpilation scan: **109 files, zero syntax errors**.
- Standalone strict TypeScript check of the changed simulation/domain modules and their seed/selector dependencies: **passed**.
- Full `npm test`, full project `npx tsc --noEmit`, and Next.js production build: **not run in this preparation environment**. `npm ci` was attempted twice but could not fetch packages because the npm registry connection returned DNS `EAI_AGAIN`; this is an environment/network limitation, not a test pass.
- Browser acceptance has not been executed in this environment.

## 4. Desktop verification required

From the extracted `LOHYRA_Simulation_MVP` directory, run:

```powershell
npm ci
npm test
npx tsc --noEmit
npm run build
```

Expected current test inventory: **89 tests across 17 files**. Do not mark the package accepted unless all tests pass, TypeScript is clean, and the production build succeeds.

## 5. Browser acceptance checklist

1. Select Provider 01. Edit profile fields, services, availability, skills, language and portfolio text; save, refresh and confirm the same profile persists. Use Discard edits and confirm unsaved changes are removed.
2. Upload a fictional JPG/PNG/WebP profile photo within the 500 KB limit, save it, and confirm it appears in Admin `ADM-05` as pending photo review. Confirm invalid type/oversize files are rejected.
3. As Admin, approve the demo photo in `ADM-05`. As Provider, submit the profile for demo review. As Admin, approve it in `ADM-04`. Confirm the Provider must separately set visibility to Visible and save before the profile appears in discovery.
4. Confirm an unapproved, hidden, or photo-unapproved profile does not appear in `/explore` or its public profile route.
5. Switch to Provider 02 and confirm Provider 01 profile, applications, bookings, notices, conversations and safety records do not leak into Provider 02's workspace.
6. Discover an open requirement, submit one application, and confirm it appears in My Applications with Submitted status. Confirm applying does not create a booking.
7. From the owning Hirer persona, shortlist an application and create a separate booking proposal. Confirm the Provider sees it in Provider Bookings.
8. Approve proposal v1 from one participant, then approve it from the other participant. Confirm only the second approval confirms the booking.
9. Propose a schedule change from Provider Reschedule. Confirm the form starts with the current proposal, proposal v2 resets both approvals, and the previous confirmed proposal remains active while v2 is pending. Confirm invalid date/time/price combinations cannot be submitted.
10. Complete the booking through Provider declaration and Hirer confirmation. Confirm reviews are unavailable before Completed and both reviews remain blind until both participants submit.
11. Send a local demo conversation message, mark it read, and report an incoming message. Confirm the same message cannot be reported twice and unrelated threads are not visible.
12. Create a Provider safety concern and confirm it appears in Provider Safety history and the simulated Admin queue. Confirm other personas cannot see the Provider's private safety records.

## 6. Preserved project constraints and unresolved control items

- Root Provider/Hirer/Admin persona selector is unchanged and remains a simulation persona chooser, not authentication.
- Existing shared browser-local simulation state, seed data, reset model and application architecture are preserved.
- No database, backend, production authentication/access controls, real identity verification, payment gateway, wallet, escrow, payout, external messaging, emergency dispatch or live tracking was added.
- Profile and photo review are local demo states only; they do not verify real identity, qualifications, credentials or media rights.
- Portfolio items remain text-only fictional samples; no actual portfolio media upload or external moderation is represented.
- The source audit's 125-versus-126 active Screen ID discrepancy remains unresolved pending owner authority. No extra Screen ID has been invented.
- Individual PRO-01–PRO-16 titles remain unavailable in the recovered source handoff; this delivery does not invent their individual names or assign unsupported one-to-one Screen ID mappings.

## 7. Gate decision

**Phase 3 implementation package:** consolidated for owner verification.  
**Gate 3 acceptance:** pending the desktop commands and browser checklist above.  
**Do not describe Phase 3 as accepted or release-ready until those checks pass.**

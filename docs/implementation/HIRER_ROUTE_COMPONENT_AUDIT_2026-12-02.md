# LOHYRA — Hirer Route & Component Audit

**Date:** 2026-12-02  
**Purpose:** Map the existing integrated simulation application to the recovered HIR-01–HIR-16 responsibilities without inventing missing screen identities or introducing duplicate state/workflows.

## Authority and constraints

- Screen responsibilities are taken from `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0` (UIUX-HANDOFF-002 V1.0), with later CHAT 00 decisions taking precedence.
- Existing source routes/components are implementation evidence only; their presence does not prove acceptance or design approval.
- Preserve the shared `SimulationProvider`, existing simulation records, local persistence and business rules.
- HIR-05 Favourites is excluded by the later Demo Mode decision. Do not implement its UI, navigation, state or persistence.
- Keep direct booking and requirement-based applications distinct. Selection/application is not booking confirmation; both parties must approve the same latest proposal version.

## Route/component findings

| Screen ID | Authoritative responsibility | Existing route/component evidence | Classification / action |
|---|---|---|---|
| HIR-01 | Find Providers / discovery entry | `/explore` → `DiscoveryPage` | Preserve and map shared discovery; verify role/context handling. |
| HIR-02 | Search Results & Provider Filtering | `/explore` → `DiscoveryPage` | Shared search/results experience; retain originating HIR-02 and PUB-03 traceability. |
| HIR-03 | Provider Details & Public Profile | `/providers/[providerId]` → `ProviderPublicProfile`; `/hirer/provider-details` is a `DemoModule` placeholder | Adapt the existing public profile for permitted Hirer context; avoid a duplicate profile data store. |
| HIR-04 | Provider Comparison | `/hirer/compare` → `DemoModule` placeholder | Replace only after the approved comparison behavior and data contract are verified; max two providers. |
| HIR-05 | Hirer Favourites & Saved Providers | No implementation target | **Excluded** by later Demo Mode decision. No UI/state/navigation. |
| HIR-06 | Hirer Requirement Management | `/hirer/requirements` → `HirerRequirements` | Existing component; verify lifecycle states, ownership and links to HIR-07/08/09. |
| HIR-07 | Create Service Requirement (five-step wizard) | `src/components/hirer/requirement-create.tsx`; route mapping not established by current route inspection | Existing component candidate; verify wizard steps, draft persistence and validation before wiring. |
| HIR-08 | Requirement Details & Application Review | `src/components/hirer/requirement-detail.tsx`; route mapping not established by current route inspection | Existing component candidate; verify applicant privacy and requirement ownership. |
| HIR-09 | Provider Application Review & Selection Details | No dedicated route confirmed | Preserve as distinct selection workflow; selection must not confirm booking. Recover exact route/component mapping. |
| HIR-10 | Hirer Application Conversation | `/hirer/conversations` → `DemoModule` placeholder; shared conversation infrastructure exists | Adapt shared conversation experience with application linkage; never conflate with booking conversation. |
| HIR-11 | Hirer Direct Booking Request | Existing shared booking workspace may support related flow; no exact dedicated Hirer route confirmed | Keep separate from requirement applications; trace to shared booking request record. |
| HIR-12 | Hirer Booking Management | `/hirer/bookings` → `BookingWorkspace role="hirer"` | Preserve and validate list/status/history behavior. |
| HIR-13 | Hirer Booking Details | `/bookings/[bookingId]` → shared `BookingWorkspace` route candidate | Reuse shared booking record and role-aware actions; validate mutual approval/version rules. |
| HIR-14 | Hirer Reschedule & Cancellation Management | `/hirer/reschedule` → `DemoModule` placeholder | Adapt only after verifying mutual reschedule, original schedule retention and cancellation reason/history. |
| HIR-15 | Hirer Completion & Payment Record | Shared booking workspace candidate; no dedicated route confirmed | Reuse lifecycle record; payment remains participant-reported UPI/cash, independent of completion. |
| HIR-16 | Hirer Reviews & Ratings | `/hirer/reviews` → `DemoModule` placeholder | Adapt after verifying completed-booking eligibility and blind individual feedback. |

## Important shared architecture findings

- Existing components include `HirerDashboard`, `HirerRequirements`, `RequirementCreate`, `RequirementDetail`, `BookingWorkspace`, `DiscoveryPage`, shared conversations and notifications.
- Several existing routes still render `DemoModule`; these are placeholders, not completed screens.
- Shared components must retain role and originating Screen ID context. Reuse does not remove or merge Screen IDs.
- Existing route/component inspection does not establish that every workflow is functionally complete.

## Unresolved mapping / verification items

1. Confirm exact route ownership for HIR-07, HIR-08, HIR-09, HIR-11 and HIR-15 from the original screen register and current navigation.
2. Verify how the existing requirement wizard/detail components are reached and how they share state with `HirerRequirements`.
3. Verify the shared booking workspace supports distinct direct-booking and requirement-origin paths.
4. Verify application conversation and booking conversation remain separate source-linked contexts.
5. Complete interaction and persistence tests after dependencies are available.

## Audit outcome

This audit establishes conservative route/component candidates only. It does **not** authorize speculative new UI or claim any HIR screen as complete. Next work should map the remaining modules and then implement the first fully specified, authorized screen in dependency order.

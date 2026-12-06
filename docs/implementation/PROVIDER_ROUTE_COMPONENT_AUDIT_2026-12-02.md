# LOHYRA Provider Route & Component Audit — 2026-12-02

## Purpose and authority

This is an implementation-evidence audit of the selected source archive. It is not a functional specification, design approval, screen-ID assignment, or implementation authorization. CHAT 00 decisions and approved screen handoffs remain controlling.

## Verified route/component inventory

| Existing route | Route component | Current implementation evidence | Safe disposition |
|---|---|---|---|
| `/provider` | `RoleLanding` with `role="provider"` | Persona-aware provider landing; links to dashboard, requirement discovery, requests, bookings, profile, communications and safety. | Preserve entry behavior; map each destination to approved Screen IDs before adapting. |
| `/provider/dashboard` | `ProviderDashboard` | Separate dashboard UI; links to profile, requests, public profile and bookings. | Preserve while mapping dashboard sub-screens and checking shared shell/state ownership. |
| `/provider/profile` | `ProviderProfileManagement` | Reads active persona and simulation store. | Preserve; compare fields and edit rules with approved profile specifications before changes. |
| `/provider/applications` | `ProviderRequests` | Uses shared simulation state; filters open requirements and submits local demo applications. | Preserve; do not assume this is the final PRO-01–PRO-16 mapping. |
| `/provider/requests` | `ProviderRequests` | Same component as `/provider/applications`; displays open requirements and local application action. | Duplicate route-to-component mapping observed. Do not create a second state or workflow; PRO-17 handoff authorization is pending. |
| `/provider/bookings` | `BookingWorkspace` with provider role | Shared booking lifecycle workspace, participant filtering and approval/version history. | Preserve shared workspace; map to booking Screen IDs before adapting. |
| `/provider/conversations` | `DemoModule` placeholder | Static fictional conversation examples. | Candidate for future shared conversation experience; do not replace until PRO-20/communications mapping is approved. |
| `/provider/reschedule` | `DemoModule` placeholder | Static reschedule/cancellation examples. | Candidate only; map to shared booking lifecycle rules and approved IDs first. |
| `/provider/reviews` | `DemoModule` placeholder | Static fictional rating examples. | Candidate only; review eligibility and blind-feedback rules must remain authoritative. |
| `/provider/safety` | `DemoModule` placeholder | Static links/items for safety topics. | Candidate only; safety workflows belong to shared SAFE routes and must not be duplicated. |
| `/providers/[providerId]` | `ProviderPublicProfile` | Existing public profile route/component exists in source inventory. | Preserve; public field eligibility and PUB-04 approval govern any changes. |

## Shared implementation evidence

- Provider profile, request/application and booking components import the existing simulation store; no parallel provider state system should be introduced.
- Conversations use the shared simulation store and `SimulationShell`; messages are explicitly local and not externally delivered.
- Safety demo components use shared simulation data and explicitly state that no contact is notified, no live location is tracked and no emergency response is initiated.
- `RoleLanding` links to existing provider routes. The dashboard component also has its own header/navigation, so shell consolidation must be planned against the approved shared design system rather than improvised screen by screen.
- `/provider/applications` and `/provider/requests` both render `ProviderRequests`; this duplication is an observed route fact, not authorization to delete either route.

## Screen-ID mapping boundary

The recovered crosswalk identifies PRO-01–PRO-16 titles and individual responsibilities as unavailable, and marks them for source recovery before mapping. PRO-17 and PRO-18 handoffs remain unauthorized for implementation. The crosswalk includes additional Provider IDs (PRO-19 onward and Provider Dashboard IDs), but exact approved ownership must be verified from the controlling register before assigning existing components to them.

No Provider Screen ID has been newly assigned to an existing route in this audit. This avoids inventing a one-to-one mapping from route names or component labels.

## Next safe actions

1. Recover the original screen register/workbook or controlling consolidated handoff section containing individual Provider and Provider Dashboard screen titles.
2. Map every Provider ID to existing route/component evidence, marking adapt, extend, create, consolidate, or preserve without implementation authorization assumptions.
3. Compare approved functional and visual handoffs for each mapped ID.
4. Implement only screens with explicit approval and authorization; preserve the shared simulation store and existing route behavior.

## Recovered authoritative PRO-01–PRO-16 group scope

The consolidated UIUX-HANDOFF-002 V1.0 (29 Nov 2026), pages 2, 5 and 12, confirms that PRO-01–PRO-16 are approved as a group, but the individual title-to-ID mapping is not recoverable. The handoff intentionally preserves blank individual titles in the source workbook; do not manufacture sixteen individual screen names.

The approved group responsibility covers:

- Provider onboarding welcome and progressive onboarding.
- Basic provider profile.
- Category and service selection, including category-specific professional details.
- Skills and experience.
- Individual service management, including add, edit, activate and deactivate.
- Pricing and work arrangements.
- Service availability (Available / Unavailable; no weekly calendar/time-slot engine).
- Service areas.
- Portfolio (optional and category-specific, moderated).
- Profile preview and editing.
- Simulated verification submission/status; profile visibility only after approval, with provider-controlled visibility after approval.
- Privacy/visibility controls and account settings.

The handoff describes group-level flow as provider onboarding → profile/services → verification/review → dashboard. It does not establish the individual PRO-01…PRO-16 sequence, exact route, or which action belongs to each ID. Those remain unmapped pending the original populated workbook or explicit CHAT 00 recovery. The same handoff requires the profile photo to be mandatory and admin-reviewed; it prohibits real identity-document or bank-detail collection.

## Simulation architecture clarification

The application is an investor-demo simulation. Continue using the existing shared `SimulationProvider` / simulation store, fictional seed records and browser-local persistence. Preserve same-browser/device localStorage behavior and its in-memory fallback. Do not add a database, backend, production authentication, live messaging, real verification, payment processing, or emergency dispatch. New approved workflows must update and reuse the existing shared simulation state rather than introduce a parallel store. All user-facing simulated outcomes must remain clearly labelled as demo behavior.

# LOHYRA — Cross-Module Integration Audit

**Date:** 2026-12-02  
**Scope:** Existing integrated simulation MVP; Provider, Hirer, Marketplace, Booking, Communication, Notifications, Safety, Admin and Investor modules.  
**Audit type:** Read-only route/component/state-flow audit. No application code changed.

## 1. Executive result

The application has one shared `SimulationProvider` and one browser-local state object (`lohyra.simulation.v1`). Several important journeys genuinely share records: Hirer requirements can receive Provider applications; a Hirer can select an application and create a linked booking; a Provider public profile can create a direct booking request; both participants can act on the same booking; booking-linked messages are shared; notices are recipient-scoped; safety records are owner-scoped; and the Investor overview reads selected shared-state totals.

However, the implementation is **partially integrated, not yet an end-to-end coherent marketplace simulation**. Major breaks occur where a screen keeps edits in component-local state, where a route is still a static `DemoModule`, where a data model cannot represent the required relationship, or where a downstream action does not create the corresponding notice/activity record.

The shared store is a useful foundation and must be preserved. The next implementation work should strengthen the existing types/store and connect existing routes/components; it should not introduce another state system or a database.

## 2. Architecture and shared-state boundary

| Area | Current implementation | Integration assessment |
|---|---|---|
| Provider | `src/app/layout.tsx` wraps the app in one `SimulationProvider` | Shared provider boundary confirmed |
| State model | `src/lib/simulation/types.ts` defines requirements, applications, bookings, messages, notices, safety and string moderation records | One shared model, but several required entities/relationships are absent |
| Persistence | `src/lib/simulation/store.tsx` reads/writes `lohyra.simulation.v1` in browser `localStorage`, with in-memory fallback | Same-browser simulation only; no database or cross-device sync |
| Seed | `src/lib/simulation/seed.ts` defines 12 provider, 6 hirer and 1 admin personas plus initial demo records | Seeded identities and core records are consistent at store level |
| Persona | `activePersonaId` is stored in shared state; `selectPersona` validates against `PERSONAS` | Shared persona selection exists; route-level role guards are inconsistent |
| Reset | `reset()` restores `initialState` | Global reset exists; confirmation flow/approved two-stage copy requires separate verification and should not be bypassed |
| Storage events | Store listens for browser `storage` events | Cross-tab updates only; this is not cross-device persistence |

## 3. End-to-end journey trace

### 3.1 Hirer requirement → Provider application → Hirer selection → Booking

1. `RequirementCreate` calls the shared `createRequirement` action. The store verifies the active persona is a Hirer, inserts a requirement owned by that persona, and adds a recipient-scoped notice to that Hirer.
2. `ProviderRequests` reads open requirements from shared state and calls `apply`. The store verifies the active persona is a Provider, prevents a duplicate application by that Provider for the same requirement, inserts the application and adds a notice to the requirement owner.
3. `RequirementDetail` reads the requirement and its applications from the same store. It allows the owner Hirer or demo Admin to select an applicant.
4. Selection updates application statuses, closes the requirement, creates a booking with `applicationId`, and adds a notice to the requirement owner.
5. The resulting booking is available to the booking workspace when the matching Provider or Hirer persona is active.

**Assessment:** Core record linkage works. Important gaps remain: selection closes the requirement and marks every other application Declined in one operation; the created booking starts with status `Requested` but the UI copy says provider approval is required; no notice is sent to the selected Provider; no explicit selection/decline outcome notice is sent to other applicants; no separate application conversation exists; and selection/booking creation is not an atomic domain action with validation of all participant/requirement conditions inside the store.

### 3.2 Provider public profile → Direct booking request → Booking workspace

`ProviderPublicProfile` reads a provider from the static `getDemoProvider` catalogue and writes a direct booking into shared `state.bookings` for the active Hirer. The booking workspace then finds it by `hirerId`/`providerId`.

**Assessment:** The direct-booking path does share a booking record. It bypasses the provider's editable profile/service state, and the request action uses hard-coded date/time/price defaults. It does not create a recipient notice for the Provider. Provider profile reporting adds a string to `state.moderation`, which is visible to the Admin moderation page.

### 3.3 Booking proposal, mutual approval, reschedule and completion

`BookingWorkspace` reads shared bookings and updates a selected booking through `updateBooking`. It tracks proposal version and participant approval flags; it supports counterpart approval only through an explicitly labelled Admin simulation action; Provider completion declaration; Hirer completion confirmation or issue raising; and a review string after completion.

**Assessment:** This is the strongest cross-role shared workflow, but it remains simplified. Rescheduling replaces the current proposal rather than retaining a durable version history, cancellation has no required reason, payment records are absent, issue raising changes the booking status without creating a linked case, review is stored as one unstructured string on the booking, and booking transitions do not create recipient-scoped notices. These findings align with the separate Booking audit; do not treat the presence of a shared booking record as full booking-module completion.

### 3.4 Booking conversation → Notifications

`ConversationsDemo` reads messages by `bookingId` and filters bookings by active persona participation (Admin can view all). Sending a message appends to shared `state.messages`. `NotificationsDemo` reads only notices whose `recipientId` matches the active persona and can mark those notices read.

**Assessment:** Booking messages and notifications use the shared store, but message scope is limited to bookings. The `Message` type has no application relationship, attachment metadata, read state or report relationship. Sending a message does not create a notice for the other participant. The application conversation, attachment and communication-control routes remain static placeholders. Notices are only generated for a small subset of requirement/application actions; booking, message, completion and safety workflows do not generate a consistent activity stream.

### 3.5 Safety records → Admin moderation

`SafetyDemo` writes trusted contacts, manual check-ins and incident reports into shared `state.safety`, with owner IDs. The helper functions in `scope.ts` filter safety records by owner and enforce the three-contact display/add limit in the component. `ProviderPublicProfile` reports a profile into `state.moderation`, which Admin can review/dismiss as strings.

**Assessment:** Safety records are owner-scoped and shared, but only contacts/check-ins/incidents are functional. User reports, safety cases, restrictions, appeals and history screens remain placeholders. A safety incident does not create an Admin case/moderation record. Admin moderation is an unrelated string queue, not a structured case workflow. Contact primary handling and limits are component-driven rather than enforced centrally in the store.

### 3.6 Admin and Investor visibility

Admin reads and updates `state.moderation` only. Investor overview reads live local totals for requirements, applications and bookings, and hard-codes the fictional provider count as 12. The workspace hub also displays shared-state totals.

**Assessment:** Investor totals reflect the current browser's simulation state and must remain labelled as fictional demo records, not traction or performance. Admin does not have a unified view of bookings, applications, safety cases, communications reports or audit events. There is no event log/activity entity that can support consistent cross-module activity views.

## 4. Cross-module integration matrix

| From → To | Current connection | Result |
|---|---|---|
| Hirer → Requirement | Shared `createRequirement` action | Integrated |
| Requirement → Provider discovery/apply | Shared requirements and applications arrays | Integrated, basic |
| Provider application → Hirer review | Shared `requirementId` and `applicationId` | Integrated, basic |
| Hirer selection → Booking | Creates linked booking with `applicationId` | Integrated, rule gaps remain |
| Provider public profile → Direct booking | Writes shared booking | Integrated, uses static profile data and hard-coded proposal defaults |
| Provider profile editor → Discovery/public profile | Editor uses local React state; discovery/public profile use static provider catalogue | **Disconnected** |
| Booking → Provider/Hirer dashboards | Dashboards use hard-coded metrics/activity | **Disconnected** |
| Booking → Conversation | Messages are linked by `bookingId` | Integrated, booking-only |
| Application → Conversation | Placeholder routes; no application-linked message model | **Disconnected** |
| Message → Other participant notification | No notice created on send | **Missing** |
| Booking lifecycle → Notifications/activity | No consistent event/notice generation | **Missing** |
| Safety record → Owner history | Owner-scoped shared safety records | Partially integrated |
| Safety report/case → Admin | No structured linkage; most routes placeholders | **Disconnected** |
| Profile report → Admin moderation | String inserted into moderation array | Integrated, rudimentary |
| Admin action → affected participant notice/audit | No linked record or notification | **Missing** |
| Reviews → Provider profile/dashboard | One string on booking; profile uses static catalogue | **Disconnected** |
| Payment record → Provider/Hirer/Investor summary | No payment entity or participant-reported record | **Missing** |
| Shared state → Investor overview/hub | Counts read from shared arrays | Integrated as demo counters only |

## 5. Critical integration findings

### P0 — Resolve before calling the simulation end-to-end coherent

1. **Provider profile data is not shared.** `ProviderProfileManagement` stores name, bio, area, visibility and services only in component-local `useState`; save only changes a local success flag. `getDemoProvider`, discovery and public profile continue reading the static provider catalogue. A user's edits do not reach other screens.
2. **Provider and Hirer dashboards are presentation-only.** Their metrics and activity are hard-coded and do not derive from shared requirements, applications, bookings, messages, profile or notices. This conflicts with the purpose of a connected investor demo, even though copy disclaims live data.
3. **No canonical activity/event stream.** Separate modules mutate arrays directly; downstream modules cannot consistently render a cross-module timeline or notifications. Booking and message actions are not represented in notices.
4. **Application and safety workflows are not fully linked.** Application conversation and safety reporting/case routes are placeholders; the current `Message` and `SafetyRecord` types cannot represent all approved relationships.

### P1 — Required for faithful approved business rules

5. Booking cancellation does not collect a reason.
6. Reschedule proposal history is not preserved; the existing proposal is overwritten.
7. Payment is not modelled as a participant-reported UPI/cash record independent of completion.
8. Completion issues do not create linked disputes/cases.
9. Review is a single string on a booking, not a distinct blind-feedback record.
10. Selection notices are incomplete: Provider and non-selected applicants do not receive appropriate outcome notices.
11. Message sending does not notify the other participant; unread/read state is absent.
12. Admin actions do not produce structured audit events or affected-user notices.
13. Contact limits/primary-contact uniqueness are not centrally enforced by domain actions.

### P2 — Navigation and consistency

14. Several provider/hirer routes still render static `DemoModule` placeholders, so their visible UI does not participate in the shared workflow.
15. Role-based access checks are inconsistent: some components validate active persona/ownership, while others only filter lists or render controls. Central domain actions should validate actor role, record ownership and allowed transitions.
16. Direct profile booking and requirement-derived booking use different creation logic; both should call one shared booking-creation action while preserving their distinct origin paths.
17. Dashboards, Investor overview and hub should read the same derived selectors to avoid inconsistent counts and labels.

## 6. Shared-state model gaps

The current `SimulationState` contains:

- `requirements`, `applications`, `bookings`, `messages`, `notices`, `safety`, `moderation`.

The current model does not contain distinct entities for:

- editable provider profiles/services and visibility/verification status;
- booking proposal version history;
- cancellation reasons;
- participant-reported payment records;
- independent review/feedback records;
- application-linked conversations/messages;
- message attachments/read/report state;
- structured reports, safety cases, disputes, restrictions and appeals;
- structured moderation/audit events;
- canonical activity events and notification preferences.

Any extension must retain the existing localStorage-only simulation architecture, existing seed IDs and business rules. No database, API, server persistence or production authentication should be introduced.

## 7. Recommended implementation order

1. **Define shared domain contracts and selectors** in the existing simulation types/store. Preserve current IDs and normalize legacy localStorage state safely. Do not create a parallel store.
2. **Connect provider profile/services** to shared state and make discovery/public profile consume the same profile/service records, with approved visibility/verification gating.
3. **Replace dashboard hard-coded data** with selectors derived from shared state and a canonical activity/notice stream. Keep metrics explicitly labelled as local demo data.
4. **Unify booking creation and transitions** for direct and requirement-derived paths; preserve proposal history, mutual approval, cancellation reason, completion issue and participant-reported payment rules.
5. **Connect communications** to both application and booking contexts; add participant-scoped unread state, notices and approved attachment/report simulation without external delivery.
6. **Connect safety reports/cases and Admin review** using structured local records, ownership, audit trail and scoped notices; retain simulated-only emergency boundaries.
7. **Connect reviews and payment summaries** to provider/hirer views without implying gateway processing, wallet, escrow, payouts, revenue or real earnings.
8. **Run focused integration tests** for both personas and Admin, persistence/reset, ownership, role guards, stale proposal approvals, and complete journey continuity. Then run build and full tests when dependencies are available.

## 8. Verification boundaries

- Source inspection completed for routes, components, types, seed, store and scope helpers listed in this report.
- This was a read-only audit; no application source files were edited.
- No browser walkthrough, build, or automated test was executed during this audit.
- Do not claim end-to-end runtime success. The current environment has previously been observed to lack `node_modules/.bin/next` and `node_modules/.bin/vitest`; re-check before attempting verification.
- No ZIP/archive was created for this audit milestone.

## 9. Files inspected

- `src/app/layout.tsx`, Provider/Hirer route pages, booking route pages, communication routes, safety routes, Admin, Investor and workspace pages.
- `src/lib/simulation/types.ts`
- `src/lib/simulation/store.tsx`
- `src/lib/simulation/seed.ts`
- `src/lib/simulation/scope.ts`
- `src/lib/simulation/providers.ts`
- `src/components/provider/dashboard.tsx`
- `src/components/hirer/dashboard.tsx`
- `src/components/provider/profile-management.tsx`
- `src/components/provider/public-profile.tsx`
- `src/components/provider/requests.tsx`
- `src/components/hirer/requirement-create.tsx`
- `src/components/hirer/requirements.tsx`
- `src/components/hirer/requirement-detail.tsx`
- `src/components/booking/workspace.tsx`
- `src/components/simulation/conversations.tsx`
- `src/components/simulation/notifications.tsx`
- `src/components/simulation/safety.tsx`
- `src/components/simulation/hub.tsx`
- `src/components/simulation/shell.tsx`
- `src/app/admin/page.tsx`
- `src/app/investor/page.tsx`

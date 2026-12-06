# LOHYRA Provider & Hirer Dashboard Route/Component Audit — 2 December 2026

## 1. Purpose and audit boundary

Static source audit of the existing Provider Dashboard (PD-01–PD-09) and Hirer Dashboard (HD-01–HD-08). This records the implementation evidence and gaps before any dashboard changes. No application code, route, data model, or shared state was changed in this audit.

Sources inspected:
- `docs/screen-id-traceability.json` for exact screen IDs, titles, and recorded route representations.
- `src/app/provider/dashboard/page.tsx`, `src/app/hirer/dashboard/page.tsx`, `src/app/provider/page.tsx`, `src/app/hirer/page.tsx`.
- `src/components/provider/dashboard.tsx`, `src/components/hirer/dashboard.tsx`.
- Provider supporting routes/components: `/provider/requests`, `/provider/applications`, `/provider/bookings`, `/provider/profile`, `ProviderRequests`, `ProviderProfileManagement`, and shared `BookingWorkspace`.
- Hirer supporting routes/components: `/hirer/requirements`, `/hirer/requirements/new`, `/hirer/bookings`, `/hirer/conversations`, and shared `BookingWorkspace`.
- `src/components/simulation/notifications.tsx`, `/notifications`, `src/lib/simulation/scope.ts`, `types.ts`, `store.tsx`, and `seed.ts`.

The consolidated design handoff is the controlling design source; this audit uses the recovered traceability register for the individual PD/HD IDs. It does not invent additional screen titles or requirements where the recovered record does not contain them.

## 2. Current route/component map

| Route | Page/component | Observed role |
|---|---|---|
| `/provider` | `RoleLanding role="provider"` | Provider role landing/entry |
| `/provider/dashboard` | `ProviderDashboard` | Provider dashboard overview |
| `/provider/requests` | `ProviderRequests` | Open requirement discovery and application submission |
| `/provider/applications` | `ProviderRequests` | Duplicate route to the same request/application component |
| `/provider/bookings` | `BookingWorkspace role="provider"` | Shared provider-side booking lifecycle |
| `/provider/profile` | `ProviderProfileManagement` | Local-only profile/service editing and visibility control |
| `/hirer` | `RoleLanding role="hirer"` | Hirer role landing/entry |
| `/hirer/dashboard` | `HirerDashboard` | Hirer dashboard overview |
| `/hirer/requirements` | `HirerRequirements` | Hirer requirement management/list foundation |
| `/hirer/requirements/new` | `RequirementCreate` | Requirement creation flow |
| `/hirer/bookings` | `BookingWorkspace role="hirer"` | Shared hirer-side booking lifecycle |
| `/hirer/conversations` | `DemoModule` | Placeholder; not connected to messaging state |
| `/notifications` | `NotificationsDemo` | Persona-scoped local notification list and mark-read action |

## 3. Provider Dashboard screen-by-screen audit

| ID | Approved register title | Existing representation | Audit finding |
|---|---|---|---|
| PD-01 | Provider Dashboard Overview | `/provider/dashboard` → `ProviderDashboard` | **Partial.** A dashboard layout, greeting, four KPI tiles, activity list, quick actions, and demo disclosure exist. KPI values and activity are hard-coded presentation fixtures, not derived from the shared simulation state. No true consolidated operational overview. |
| PD-02 | Provider Dashboard Navigation | Sidebar inside `ProviderDashboard` | **Partial.** Navigation links to overview, requests/applications, profile/services, public profile, and marketplace. It omits direct booking, conversation, notification, review, safety/support, and settings destinations. No active-persona-aware navigation state is evident. |
| PD-03 | Provider Booking Overview | Link to `/provider/bookings` from dashboard; route uses `BookingWorkspace` | **Partial.** Booking management exists in a shared lifecycle component and filters bookings by active provider persona. Dashboard has no booking summary/list derived from that data; booking workspace limitations are tracked separately in the booking audit. |
| PD-04 | Provider Application Overview | Dashboard link to `/provider/requests`; `ProviderRequests` | **Partial.** The linked component lists open requirements and permits a local application submission. It does not provide a provider-owned application status overview, filtering/status tabs, application summaries, or full application management. `/provider/applications` duplicates the same component. |
| PD-05 | Provider Services & Availability Overview | Dashboard link to `/provider/profile`; `ProviderProfileManagement` | **Partial.** Profile screen displays individual service examples with price/work mode/availability and local add/toggle controls. Edits are component-local and are not persisted to shared simulation state or localStorage. No dashboard-level service/availability summary. |
| PD-06 | Provider Profile & Verification Overview | Dashboard link to `/provider/profile` | **Partial.** Basic editable profile fields and a local visibility toggle exist. Verification status, completion summary, privacy controls, and a reliable public preview workflow are not implemented. The component explicitly states that no real identity/qualification verification is performed. |
| PD-07 | Provider Earnings & Payment Summary | No earnings/payment summary in `ProviderDashboard` | **Not implemented.** No provider earnings summary or participant-reported payment status aggregation is present. Must remain a summary of agreed booking value and participant-reported paid/pending status only if/when implemented; no wallet, payout, gateway, escrow, or platform-held funds. |
| PD-08 | Provider Notifications & Activity | Hard-coded dashboard activity; shared `/notifications` → `NotificationsDemo` | **Partial.** Dashboard activity is static fixture content and is not linked to notices or activity events. `/notifications` filters notices by recipient and supports marking a notice read in shared state. Notice schema only has id, recipientId, title, body, read; no categories, timestamps, preferences, or event timeline. |
| PD-09 | Provider Dashboard Settings | No settings destination/component | **Not implemented.** No dedicated settings screen or settings workflow found. Profile editing is not a substitute for account/privacy/notification/support settings. Preserve the no-auth demo boundary; do not introduce login/session infrastructure. |

## 4. Hirer Dashboard screen-by-screen audit

| ID | Approved register title | Existing representation | Audit finding |
|---|---|---|---|
| HD-01 | Hirer Dashboard Overview | `/hirer/dashboard` → `HirerDashboard` | **Partial.** Overview, four KPI tiles, activity, quick actions, and demo disclosure exist. Counts and activity are hard-coded fixtures rather than derived from the current hirer’s requirements, applications, bookings, messages, or notices. |
| HD-02 | Hirer Dashboard Navigation | Sidebar inside `HirerDashboard` | **Partial.** Links to overview, requirements, find providers, and create requirement. Does not directly expose booking management, application review, conversations, notifications, reviews, safety/support, or settings. |
| HD-03 | Hirer Requirements Overview | Dashboard links to `/hirer/requirements` → `HirerRequirements` | **Partial.** A separate requirement management screen and creation route exist. Dashboard summary values are not derived from the current persona’s requirement records. Detailed requirement/application workflow coverage remains in the Hirer audit. |
| HD-04 | Hirer Booking Overview | Dashboard link to `/hirer/bookings` → `BookingWorkspace` | **Partial.** Shared booking workspace filters bookings by active hirer persona and exposes booking lifecycle actions. Dashboard has no live-from-simulation booking summary/list. Booking-specific gaps are documented in the booking audit. |
| HD-05 | Hirer Applications Overview | Dashboard quick action to `/hirer/requirements`; requirement review foundation | **Partial.** Application review is reached through requirement management. Dashboard application count is a hard-coded fixture, not derived from applications for the hirer’s own requirements. No consolidated application status overview. |
| HD-06 | Hirer Messages & Conversations Overview | Static unread-message tile; `/hirer/conversations` → `DemoModule` | **Not implemented as a working overview.** The tile is hard-coded and links to requirements; the conversations route is a placeholder. Existing message data is booking-only and the communication audit records the missing conversation/application linkage and read state. |
| HD-07 | Hirer Notifications & Activity | Static dashboard activity; shared `/notifications` → `NotificationsDemo` | **Partial.** Shared notifications are recipient-scoped and can be marked read. Hirer dashboard activity is fixture-only; no unified activity timeline, notification category display, preferences, or event-derived summary. |
| HD-08 | Hirer Dashboard Settings | No settings destination/component | **Not implemented.** No dedicated hirer settings screen or settings workflow found. Do not add production authentication/session functionality under this screen ID. |

## 5. Shared simulation state and architectural constraints

- `SimulationProvider` in `src/lib/simulation/store.tsx` remains the single shared state owner. It reads/writes the existing `lohyra.simulation.v1` localStorage key, normalizes version-1 state, and retains an in-memory fallback when browser storage is unavailable.
- `SimulationState` currently contains `activePersonaId`, `requirements`, `applications`, `bookings`, `messages`, `notices`, `safety`, and `moderation`. It has no provider service/profile record collection, payment records, activity-event stream, dashboard settings, or preferences.
- `Notice` currently contains only `{ id, recipientId, title, body, read }`. `noticesForPersona` correctly filters by recipient ID; `NotificationsDemo` updates the matching recipient-owned notice.
- Seed data contains fictional personas and a small set of requirements, applications, bookings, messages, notices, and safety records. The dashboard tiles/activity fixtures do not correspond reliably to these seed records.
- Provider profile/service editor uses component-local React state; it does not call `useSimulation().update`. Its visible changes therefore are not shared across routes or persisted in the existing simulation store.
- Dashboard components currently do not consume `useSimulation`; their hard-coded labels, counts, and activity do not change with the active persona or shared workflow state.

**Architecture guardrail:** Any later dashboard implementation must extend the existing shared simulation state/provider and existing route/component system. Do not introduce a database, backend, API, second state provider, duplicate data store, or real authentication. Preserve persona-scoped visibility and fictional-demo disclosure.

## 6. Cross-cutting correctness and scope constraints

1. Derive dashboard counts from records owned by the active persona; never present hard-coded fixture values as current simulation state.
2. Do not show fictional counts as real demand, customers, earnings, traction, or platform performance.
3. Provider services must retain independent price, work mode, and Available/Unavailable state. Profile/service edits should use the existing shared simulation store if later authorized.
4. Verification must remain explicitly simulated. Do not collect real identity documents or bank details or imply government verification.
5. Provider payment summary, if implemented, is limited to agreed booking value and participant-reported payment records. No wallet, escrow, payout, payment gateway, or platform custody.
6. Notification data remains recipient-specific. Critical alerts cannot be disabled through ordinary preferences if notification preferences are later introduced.
7. No favorites/saved-provider functionality: HIR-05 remains excluded by the later CHAT 00 Demo Mode decision.
8. Settings must not introduce production login, signup, OTP, session management, or account-auth infrastructure.
9. Existing persona selection entry point and its behavior remain unchanged.

## 7. Audit outcome

- PD-01–PD-09: no screen is fully complete on the observed evidence; PD-07 and PD-09 are absent; the remaining IDs have partial foundations only.
- HD-01–HD-08: no screen is fully complete on the observed evidence; HD-06 and HD-08 are absent as functional dashboard capabilities; the remaining IDs have partial foundations only.
- The traceability JSON currently labels several of these items `implemented` despite its own frontend representation text explicitly stating “not implemented” (PD-07, PD-09, HD-08) or “sample/placeholder” (HD-06). This audit records the observable code state rather than accepting those broad status labels uncritically.
- No code changes were made. Next suitable implementation work, after source/design approval is confirmed, is to make the two dashboard overviews state-derived and persona-scoped, then connect their navigation and summaries to existing workflows without creating duplicate state.

## 8. Verification

- Static route/component and state-source inspection: completed.
- Build/test/browser verification: not performed in this audit. The working environment previously had incomplete dependencies and missing Next/Vitest executables; no build or test success is claimed.

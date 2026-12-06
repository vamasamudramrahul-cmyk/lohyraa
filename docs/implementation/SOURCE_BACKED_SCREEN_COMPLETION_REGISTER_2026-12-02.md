# LOHYRA — Source-Backed Screen Completion & Route Register

**Date:** 2 December 2026  
**Baseline:** `LOHYRA_Simulation_MVP_v1.1.1_Integrated`  
**Purpose:** Reconcile the 132 registered Screen IDs against the actual checked-in Next.js route tree. This is an evidence register, not a claim that every screen is complete.

## 1. Register integrity

- Screen IDs present in `docs/screen-id-traceability.json`: **132**.
- Entries marked `excluded` in that file: **7**.
- Remaining entries by subtraction: **125**.
- The project’s earlier control notes state **126 active** IDs, but the current 132-entry JSON marks **7** as excluded (AUTH-01–AUTH-06 and HIR-05), yielding **125**. This one-ID discrepancy must be reconciled by the project owner; it is not silently changed here.
- Status counts in the existing JSON: `{'implemented': 51, 'partially implemented': 43, 'excluded': 7, 'placeholder': 31}`.
- Existing per-ID status values are retained as source assertions; this audit does not promote a screen to complete merely because a route exists.

## 2. Actual App Router inventory

Found **49** `page.tsx` route files. Exact route-to-page-file evidence:

| Route | Page file | Imported component(s) | Generic DemoModule placeholder |
|---|---|---|---|
| `/about` | `src/app/about/page.tsx` | DemoModule | Yes |
| `/admin` | `src/app/admin/page.tsx` | useSimulation, SimulationShell | No |
| `/bookings/[bookingId]` | `src/app/bookings/[bookingId]/page.tsx` | BookingWorkspace | No |
| `/communications/application` | `src/app/communications/application/page.tsx` | DemoModule | Yes |
| `/communications/attachments` | `src/app/communications/attachments/page.tsx` | DemoModule | Yes |
| `/communications/booking` | `src/app/communications/booking/page.tsx` | DemoModule | Yes |
| `/communications/controls` | `src/app/communications/controls/page.tsx` | DemoModule | Yes |
| `/communications` | `src/app/communications/page.tsx` | ConversationsDemo | No |
| `/demo` | `src/app/demo/page.tsx` | DemoEntry | No |
| `/explore` | `src/app/explore/page.tsx` | DiscoveryPage | No |
| `/help` | `src/app/help/page.tsx` | DemoModule | Yes |
| `/hirer/bookings` | `src/app/hirer/bookings/page.tsx` | BookingWorkspace | No |
| `/hirer/compare` | `src/app/hirer/compare/page.tsx` | DemoModule | Yes |
| `/hirer/conversations` | `src/app/hirer/conversations/page.tsx` | DemoModule | Yes |
| `/hirer/dashboard` | `src/app/hirer/dashboard/page.tsx` | HirerDashboard | No |
| `/hirer` | `src/app/hirer/page.tsx` | RoleLanding | No |
| `/hirer/provider-details` | `src/app/hirer/provider-details/page.tsx` | DemoModule | Yes |
| `/hirer/requirements/[requirementId]` | `src/app/hirer/requirements/[requirementId]/page.tsx` | RequirementDetail | No |
| `/hirer/requirements/new` | `src/app/hirer/requirements/new/page.tsx` | RequirementCreate | No |
| `/hirer/requirements` | `src/app/hirer/requirements/page.tsx` | HirerRequirements | No |
| `/hirer/reschedule` | `src/app/hirer/reschedule/page.tsx` | DemoModule | Yes |
| `/hirer/reviews` | `src/app/hirer/reviews/page.tsx` | DemoModule | Yes |
| `/how-it-works` | `src/app/how-it-works/page.tsx` | (inspect page source) | No |
| `/investor` | `src/app/investor/page.tsx` | useSimulation | No |
| `/notifications` | `src/app/notifications/page.tsx` | NotificationsDemo | No |
| `/` | `src/app/page.tsx` | DemoEntry | No |
| `/provider/applications` | `src/app/provider/applications/page.tsx` | ProviderRequests | No |
| `/provider/bookings` | `src/app/provider/bookings/page.tsx` | BookingWorkspace | No |
| `/provider/conversations` | `src/app/provider/conversations/page.tsx` | DemoModule | Yes |
| `/provider/dashboard` | `src/app/provider/dashboard/page.tsx` | ProviderDashboard | No |
| `/provider` | `src/app/provider/page.tsx` | RoleLanding | No |
| `/provider/profile` | `src/app/provider/profile/page.tsx` | ProviderProfileManagement | No |
| `/provider/requests` | `src/app/provider/requests/page.tsx` | ProviderRequests | No |
| `/provider/reschedule` | `src/app/provider/reschedule/page.tsx` | DemoModule | Yes |
| `/provider/reviews` | `src/app/provider/reviews/page.tsx` | DemoModule | Yes |
| `/provider/safety` | `src/app/provider/safety/page.tsx` | DemoModule | Yes |
| `/providers/[providerId]` | `src/app/providers/[providerId]/page.tsx` | ProviderPublicProfile | No |
| `/safety/case` | `src/app/safety/case/page.tsx` | useSimulation, SimulationShell | No |
| `/safety/checkins` | `src/app/safety/checkins/page.tsx` | SafetyDemo | No |
| `/safety/contacts` | `src/app/safety/contacts/page.tsx` | SafetyDemo | No |
| `/safety/guidelines` | `src/app/safety/guidelines/page.tsx` | DemoModule | Yes |
| `/safety/history` | `src/app/safety/history/page.tsx` | SafetyHistory | No |
| `/safety/incidents` | `src/app/safety/incidents/page.tsx` | SafetyDemo | No |
| `/safety` | `src/app/safety/page.tsx` | DemoModule | Yes |
| `/safety/report` | `src/app/safety/report/page.tsx` | SafetyDemo | No |
| `/safety/restrictions` | `src/app/safety/restrictions/page.tsx` | DemoModule | Yes |
| `/safety/sos` | `src/app/safety/sos/page.tsx` | DemoModule | Yes |
| `/safety-trust` | `src/app/safety-trust/page.tsx` | DemoModule | Yes |
| `/workspace` | `src/app/workspace/page.tsx` | SimulationHub | No |

## 3. Generic placeholder routes confirmed in source

Found **20** route files that directly render `DemoModule`. These are not operational workflows merely because they have a route.

- `/about` — `src/app/about/page.tsx`
- `/communications/application` — `src/app/communications/application/page.tsx`
- `/communications/attachments` — `src/app/communications/attachments/page.tsx`
- `/communications/booking` — `src/app/communications/booking/page.tsx`
- `/communications/controls` — `src/app/communications/controls/page.tsx`
- `/help` — `src/app/help/page.tsx`
- `/hirer/compare` — `src/app/hirer/compare/page.tsx`
- `/hirer/conversations` — `src/app/hirer/conversations/page.tsx`
- `/hirer/provider-details` — `src/app/hirer/provider-details/page.tsx`
- `/hirer/reschedule` — `src/app/hirer/reschedule/page.tsx`
- `/hirer/reviews` — `src/app/hirer/reviews/page.tsx`
- `/provider/conversations` — `src/app/provider/conversations/page.tsx`
- `/provider/reschedule` — `src/app/provider/reschedule/page.tsx`
- `/provider/reviews` — `src/app/provider/reviews/page.tsx`
- `/provider/safety` — `src/app/provider/safety/page.tsx`
- `/safety/guidelines` — `src/app/safety/guidelines/page.tsx`
- `/safety` — `src/app/safety/page.tsx`
- `/safety/restrictions` — `src/app/safety/restrictions/page.tsx`
- `/safety/sos` — `src/app/safety/sos/page.tsx`
- `/safety-trust` — `src/app/safety-trust/page.tsx`

## 4. Screen-ID register

| Screen ID | Module | Source title | Existing status | Frontend representation recorded in traceability source |
|---|---|---|---|
| PUB-01 | Public Website | Homepage | implemented | Public landing and discovery route |
| PUB-02 | Public Website | Explore Services | implemented | Public landing and discovery route |
| PUB-03 | Public Website | Search Results | implemented | Public landing and discovery route |
| PUB-04 | Public Website | Provider Public Profile | implemented | Provider public profile route with Overview, Services, Portfolio and Reviews tabs |
| PUB-05 | Public Website | About Us | partially implemented | Public information page /about |
| PUB-06 | Public Website | How It Works | partially implemented | Public journey explainer /how-it-works |
| PUB-07 | Public Website | Safety & Trust | partially implemented | Safety and trust information /safety-trust |
| PUB-08 | Public Website | Help & Contact | partially implemented | Help and contact demo /help |
| AUTH-01 | Authentication | Choose Account Type | excluded | Not implemented |
| AUTH-02 | Authentication | Provider Registration | excluded | Not implemented |
| AUTH-03 | Authentication | Hirer Registration | excluded | Not implemented |
| AUTH-04 | Authentication | Common Login | excluded | Not implemented |
| AUTH-05 | Authentication | Forgot Password | excluded | Not implemented |
| AUTH-06 | Authentication | Password Reset | excluded | Not implemented |
| PRO-01 | Provider | [Title not populated in source register] | implemented | Provider profile management foundation; demo onboarding context only |
| PRO-02 | Provider | [Title not populated in source register] | implemented | Provider profile details editor (shared management page) |
| PRO-03 | Provider | [Title not populated in source register] | implemented | Category/service selection foundation (limited sample category in current batch) |
| PRO-04 | Provider | [Title not populated in source register] | implemented | Category-specific professional details (not yet implemented) |
| PRO-05 | Provider | [Title not populated in source register] | implemented | Skills and experience display/editor foundation |
| PRO-06 | Provider | [Title not populated in source register] | implemented | Individual service management foundation |
| PRO-07 | Provider | [Title not populated in source register] | implemented | Pricing/work arrangements represented in service management |
| PRO-08 | Provider | [Title not populated in source register] | implemented | Per-service availability control |
| PRO-09 | Provider | [Title not populated in source register] | implemented | Service-area field foundation |
| PRO-10 | Provider | [Title not populated in source register] | implemented | Portfolio placeholder panel; moderation integration pending |
| PRO-11 | Provider | [Title not populated in source register] | implemented | Profile preview represented by public profile route |
| PRO-12 | Provider | [Title not populated in source register] | implemented | Verification status intentionally backend-dependent; no real document collection |
| PRO-13 | Provider | [Title not populated in source register] | implemented | Visibility/privacy demo control; backend enforcement pending |
| PRO-14 | Provider | [Title not populated in source register] | implemented | Profile editing via shared management page |
| PRO-15 | Provider | [Title not populated in source register] | implemented | Not mapped separately; grouped provider profile management responsibility |
| PRO-16 | Provider | [Title not populated in source register] | implemented | Account settings not implemented in this batch |
| PRO-17 | Provider | Provider Request & Application Inbox | implemented | Provider requests and application inbox at /provider/requests |
| PRO-18 | Provider | Booking Request Details & Response | implemented | Provider-side booking request/proposal response is represented in the shared booking workspace. |
| PRO-19 | Provider | Requirement Application Management | partially implemented | Provider requirement application workspace /provider/applications |
| PRO-20 | Provider | Provider Application Conversation | partially implemented | Provider application conversation demo /provider/conversations |
| PRO-21 | Provider | Provider Booking Management | partially implemented | Provider booking management is represented in /provider/bookings. |
| PRO-22 | Provider | Provider Booking Details | partially implemented | Provider booking detail is represented in the shared booking workspace. |
| PRO-23 | Provider | Provider Reschedule & Cancellation Management | partially implemented | Provider reschedule and cancellation view /provider/reschedule |
| PRO-24 | Provider | Provider Booking Completion & Payment Record | partially implemented | Provider completion/payment note controls are represented in the shared booking workspace. |
| PRO-25 | Provider | Provider Reviews & Ratings Management | partially implemented | Provider review management demo /provider/reviews |
| PRO-26 | Provider | Provider Safety, Complaints & Support | partially implemented | Provider safety and support /provider/safety |
| HIR-01 | Hirer | Find Providers | implemented | Public landing and discovery route |
| HIR-02 | Hirer | Search Results & Provider Filtering | implemented | Public landing and discovery route |
| HIR-03 | Hirer | Provider Details & Public Profile | partially implemented | Provider detail directory /hirer/provider-details |
| HIR-04 | Hirer | Provider Comparison | partially implemented | Provider comparison selection /hirer/compare |
| HIR-05 | Hirer | Hirer Favourites & Saved Providers | excluded | Not implemented — favourites are removed from committed MVP scope |
| HIR-06 | Hirer | Hirer Requirement Management | implemented | Requirement management list at /hirer/requirements |
| HIR-07 | Hirer | Create Service Requirement | implemented | Requirement creation form at /hirer/requirements/new |
| HIR-08 | Hirer | Requirement Details & Application Review | implemented | Requirement detail and application review at /hirer/requirements/[requirementId] |
| HIR-09 | Hirer | Provider Application Review & Selection Details | implemented | Application shortlist selection only; no final provider selection or booking |
| HIR-10 | Hirer | Hirer Application Conversation | partially implemented | Hirer application conversation demo /hirer/conversations |
| HIR-11 | Hirer | Hirer Direct Booking Request | implemented | Direct booking proposal and request lifecycle are represented in the shared booking workspace. |
| HIR-12 | Hirer | Hirer Booking Management | partially implemented | Hirer booking management is represented in /hirer/bookings. |
| HIR-13 | Hirer | Hirer Booking Details | partially implemented | Hirer booking detail is represented in the shared booking workspace. |
| HIR-14 | Hirer | Hirer Reschedule & Cancellation Management | partially implemented | Hirer reschedule and cancellation view /hirer/reschedule |
| HIR-15 | Hirer | Hirer Booking Completion & Payment Record | implemented | Hirer completion confirmation and participant-reported payment note are represented in the shared booking workspace. |
| HIR-16 | Hirer | Hirer Reviews & Ratings | partially implemented | Hirer reviews demo /hirer/reviews |
| BOOK-01 | Booking | Booking Request Creation & Initial Record | partially implemented | Booking request lifecycle foundation with fictional local records; creation from provider discovery remains pending. |
| BOOK-02 | Booking | Booking Request Details | implemented | Booking details and current proposal are displayed in the shared booking workspace. |
| BOOK-03 | Booking | Provider Response | implemented | Provider approval and proposal response are represented in the shared booking workspace. |
| BOOK-04 | Booking | Hirer Response & Proposal Review | implemented | Hirer proposal review and approval are represented in the shared booking workspace. |
| BOOK-05 | Booking | Mutual Booking Confirmation | partially implemented | Mutual approval of the same proposal version is required for confirmation. |
| BOOK-06 | Booking | Confirmed Booking Record & Lifecycle | partially implemented | Confirmed booking state is shown only after both approvals of the same proposal version. |
| BOOK-07 | Booking | Booking Reschedule Management | implemented | New proposal versions support date/time changes and reset both approvals. |
| BOOK-08 | Booking | Booking Cancellation Management | implemented | Cancellation action and cancelled status are represented in local demo state. |
| BOOK-09 | Booking | Service Start & Completion Management | partially implemented | Provider completion declaration and hirer confirmation are represented. |
| BOOK-10 | Booking | Booking Issue & Dispute Management | partially implemented | Hirer can raise a local demo issue after provider completion declaration. |
| BOOK-11 | Booking | Booking Payment Record Management | partially implemented | Participant-reported payment note only; no processing or verification. |
| BOOK-12 | Booking | Booking Notifications & Reminders | partially implemented | Notification/reminder centre placeholder /communications; no push/email/SMS delivery |
| BOOK-13 | Booking | Booking History & Activity Timeline | implemented | Booking activity timeline is represented in the shared booking workspace. |
| COM-01 | Communication | Communication Inbox | partially implemented | Communication inbox /communications |
| COM-02 | Communication | Booking Conversation | partially implemented | Booking conversation demo /communications/booking |
| COM-03 | Communication | Application Conversation | partially implemented | Application conversation demo /communications/application |
| COM-04 | Communication | Message Details & Attachments | partially implemented | Attachment policy/details /communications/attachments |
| COM-05 | Communication | Communication Reporting & Controls | partially implemented | Reporting and communication controls /communications/controls |
| SAFE-01 | Safety | Safety Centre | partially implemented | Safety centre /safety |
| SAFE-02 | Safety | Trusted Contacts Management | partially implemented | Trusted contacts demo /safety/contacts |
| SAFE-03 | Safety | Safety Check-ins | partially implemented | Manual check-ins demo /safety/checkins |
| SAFE-04 | Safety | Report a User | partially implemented | Report user demo /safety/report |
| SAFE-05 | Safety | Incident Reporting | partially implemented | Incident reporting demo /safety/incidents |
| SAFE-06 | Safety | SOS / Emergency Assistance | placeholder | Emergency guidance only /safety/sos; no SOS dispatch |
| SAFE-07 | Safety | Safety Case Details | partially implemented | Safety case details demo /safety/case |
| SAFE-08 | Safety | Safety Case Tracking | partially implemented | Safety case tracking represented in safety case demo |
| SAFE-09 | Safety | Safety Guidelines & Resources | partially implemented | Safety guidelines /safety/guidelines |
| SAFE-10 | Safety | Safety Restrictions & Account Protection | partially implemented | Account protection information /safety/restrictions |
| SAFE-11 | Safety | Safety History | partially implemented | Safety history demo /safety/history |
| PD-01 | Provider Dashboard | Provider Dashboard Overview | implemented | Provider dashboard overview at /provider/dashboard |
| PD-02 | Provider Dashboard | Provider Dashboard Navigation | implemented | Provider workspace navigation represented by dashboard sidebar |
| PD-03 | Provider Dashboard | Provider Booking Overview | partially implemented | Provider booking overview link/workspace foundation implemented. |
| PD-04 | Provider Dashboard | Provider Application Overview | implemented | Provider application overview/inbox foundation at /provider/requests |
| PD-05 | Provider Dashboard | Provider Services & Availability Overview | implemented | Services and availability entry point at /provider/profile |
| PD-06 | Provider Dashboard | Provider Profile & Verification Overview | implemented | Profile and visibility entry point at /provider/profile |
| PD-07 | Provider Dashboard | Provider Earnings & Payment Summary | implemented | Earnings/payment summary not implemented; no wallet or payment processing |
| PD-08 | Provider Dashboard | Provider Notifications & Activity | implemented | Notifications/activity summary sample only; live notification API pending |
| PD-09 | Provider Dashboard | Provider Dashboard Settings | implemented | Settings not implemented; profile management is separate |
| HD-01 | Hirer Dashboard | Hirer Dashboard Overview | implemented | Hirer dashboard overview at /hirer/dashboard |
| HD-02 | Hirer Dashboard | Hirer Dashboard Navigation | implemented | Hirer workspace navigation sidebar |
| HD-03 | Hirer Dashboard | Hirer Requirements Overview | implemented | Requirements overview at /hirer/requirements |
| HD-04 | Hirer Dashboard | Hirer Booking Overview | partially implemented | Hirer booking overview link/workspace foundation implemented. |
| HD-05 | Hirer Dashboard | Hirer Applications Overview | implemented | Application summary linked to requirement review foundation |
| HD-06 | Hirer Dashboard | Hirer Messages & Conversations Overview | implemented | Messaging summary placeholder; communication API pending |
| HD-07 | Hirer Dashboard | Hirer Notifications & Activity | implemented | Activity summary sample only; notifications API pending |
| HD-08 | Hirer Dashboard | Hirer Dashboard Settings | implemented | Hirer settings not implemented |
| ADM-01 | Admin | Admin Login & Access Control | placeholder | Restricted admin access boundary information; no public login |
| ADM-02 | Admin | Admin Dashboard Overview | placeholder | Admin control centre hub /admin |
| ADM-03 | Admin | User Management | placeholder | Admin module navigation hub /admin |
| ADM-04 | Admin | Provider Verification Management | placeholder | Verification simulation module navigation /admin |
| ADM-05 | Admin | Profile & Portfolio Moderation | placeholder | Moderation module navigation /admin |
| ADM-06 | Admin | Service Category & Listing Management | placeholder | Category management module navigation /admin |
| ADM-07 | Admin | Requirement Management | placeholder | Requirement management module navigation /admin |
| ADM-08 | Admin | Application Management | placeholder | Application management module navigation /admin |
| ADM-09 | Admin | Booking Management | placeholder | Booking management module navigation /admin |
| ADM-10 | Admin | Communication & Message Moderation | placeholder | Communication moderation module navigation /admin |
| ADM-11 | Admin | Complaints, Disputes & Safety Case Management | placeholder | Complaint and safety case module navigation /admin |
| ADM-12 | Admin | Safety Incident Management | placeholder | Incident management module navigation /admin |
| ADM-13 | Admin | Review & Rating Moderation | placeholder | Review moderation module navigation /admin |
| ADM-14 | Admin | Notification & Announcement Management | placeholder | Announcement module navigation /admin |
| ADM-15 | Admin | Locality Management | placeholder | Locality management module navigation /admin |
| ADM-16 | Admin | Account Restrictions & Suspension Management | placeholder | Account restriction module navigation /admin |
| ADM-17 | Admin | Appeals Management | placeholder | Appeals module navigation /admin |
| ADM-18 | Admin | Admin Roles & Permissions | placeholder | Role/permission module navigation /admin |
| ADM-19 | Admin | Admin Audit Log | placeholder | Audit log module navigation /admin |
| ADM-20 | Admin | Admin Settings & Platform Configuration | placeholder | Platform settings module navigation /admin |
| INV-01 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-02 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-03 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-04 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-05 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-06 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-07 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-08 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-09 | Investor | [Title not populated in source register] | placeholder | Not implemented |
| INV-10 | Investor | [Title not populated in source register] | placeholder | Not implemented |

## 5. Findings requiring correction or owner decision

1. The existing JSON still labels several screens as implemented/partially implemented based on earlier broad frontend representations. A route or a generic component is not sufficient evidence of screen-level acceptance.
2. The Investor IDs have no individual titles in this JSON, despite a later implementation note describing ten narrative sections. The authoritative individual section names are not present in this register; do not invent them.
3. Admin ADM-02–ADM-20 currently share a single `/admin` page. The recent Admin integration added shared moderation/case actions, but it does not establish that all twenty distinct admin responsibilities are implemented.
4. Communication subroutes and several Provider/Hirer screens remain generic DemoModule placeholders. The communication foundation in shared components does not automatically make those placeholder routes complete.
5. Safety SOS is intentionally guidance-only and simulated. Do not implement dispatch, live tracking or real emergency calls.
6. PUB-02 route ownership remains subject to the previously recorded route conflict. Do not change `/explore` ownership or wire new navigation without the approved route decision.
7. About, Safety & Trust, and Help & Contact remain approval/content-dependent. Existing informational placeholders are not promoted to approved page designs.

## 6. QA status

- Route inventory: completed by filesystem inspection.
- Placeholder detection: completed by source inspection of route page files.
- 132-ID register reconciliation: completed against the checked-in JSON.
- TypeScript check: blocked; `node_modules/.bin/tsc` is absent.
- Next.js build: blocked; `node_modules/.bin/next` is absent.
- Vitest: blocked; `node_modules/.bin/vitest` is absent.
- Browser QA: not performed; no running app/test browser session is available.
- No code or business-rule changes were made in this register milestone.

## 7. Next implementation order

1. Resolve the 125-versus-126 active-ID count with the authoritative control register.
2. Recover the missing Investor section titles and exact PUB-02 route decision from approved source/CHAT 00 control.
3. Implement approved, non-blocked functional placeholders by reusing existing shared components and state; do not create parallel stores or invented workflows.
4. Keep approval-blocked public pages out of implementation until approval is explicit.
5. Restore dependencies, then run TypeScript, production build, unit tests and desktop browser journeys.

## 8. Evidence boundary

This report describes files and text found in the working source tree on 2 December 2026. It does not claim that UI interactions have been browser-tested, that all 126/125 active screen responsibilities pass acceptance, or that a production build succeeds.

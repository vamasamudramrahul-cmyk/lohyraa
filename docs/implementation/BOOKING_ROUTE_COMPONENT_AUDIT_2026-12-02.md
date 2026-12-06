# LOHYRA — Booking Route & Component Audit

**Date:** 2026-12-02  
**Scope:** BOOK-01–BOOK-13  
**Purpose:** Trace approved booking responsibilities to the existing integrated simulation application before implementation changes. This is an audit only; no booking behavior or state was changed.

## Authority and constraints

Screen titles, responsibilities, permissions, states and links below are taken from `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0(2).docx`, Booking section (pages 13–14), and its locked product rules (pages 2–3). Later CHAT 00 constraints remain controlling: preserve the existing single `SimulationProvider`, simulation-only localStorage architecture and current persona selector; do not add a database, backend, API, real payment processing or real-world service claims.

The handoff requires direct booking and requirement-based applications to remain separate paths. A provider's response or a hirer's applicant selection is not booking confirmation. Both parties must approve the same latest proposal version; changing a proposal invalidates earlier approvals. Rescheduling is mutual and leaves the original schedule active until accepted. Eligible cancellation requires a reason. Provider declares start/completion; hirer confirms completion or raises an issue. Payment records are participant-reported and independent of completion. Reviews follow completed bookings; individual feedback remains blind.

## Existing implementation evidence

- Shared routes: `/hirer/bookings`, `/provider/bookings`, and `/bookings/[bookingId]`.
- Shared component: `src/components/booking/workspace.tsx`.
- Separate role routes `/hirer/reschedule` and `/provider/reschedule` currently render static `DemoModule` placeholders.
- `/notifications` renders `NotificationsDemo`; booking notifications are not clearly linked to booking IDs in the current `Notice` type.
- `src/lib/simulation/types.ts` defines a compact `Booking` and `Proposal`. It has no explicit cancellation reason, start timestamp, completion timestamp, dispute/case link, payment record, notification-to-booking relation, or immutable event model.
- `src/lib/simulation/store.tsx` supplies the shared `updateBooking`/`update` actions and persists to the existing browser `localStorage` key. Keep this state system; do not introduce a parallel store.
- `BookingWorkspace` includes participant approval flags and increments proposal versions/reset approvals on a changed proposal. It also includes a clearly labelled admin counterpart-approval simulation. That admin facilitator action is a demo affordance, not genuine participant consent.
- Current status enum: `Requested`, `Awaiting approval`, `Confirmed`, `Change proposed`, `Cancelled`, `Completion awaiting hirer`, `Completed`, `Issue raised`.

## Screen-by-screen traceability

| ID | Approved screen | Existing route/component mapping | Audit result / gap |
|---|---|---|---|
| BOOK-01 | Booking Request Creation & Initial Record | No dedicated shared booking-request creation component found. Hirer entry point exists at `/hirer/bookings`; requirement creation/application components are separate. | **Missing.** Need a booking creation path that records source (`direct` or `requirement-based`), selected provider/service and duplicate-prevention context. Submission must not confirm booking. Preserve the separate application path. |
| BOOK-02 | Booking Request Details | `/bookings/[bookingId]` → `BookingWorkspace` | **Partial.** Shows booking summary, proposal and history, but route hardcodes `role="hirer"`; request origin, expiry and full role-aware action handling are not evidenced. |
| BOOK-03 | Provider Response | `/provider/bookings` → `BookingWorkspace` | **Partial.** Provider can approve or propose revised terms. Decline with reason and explicit response-state handling are absent. Existing acceptance is not itself confirmation. |
| BOOK-04 | Hirer Response & Proposal Review | `/hirer/bookings` and `/bookings/[bookingId]` → `BookingWorkspace` | **Partial.** Hirer can approve and counter-propose via shared proposal fields. Explicit decline/cancel response and expiry handling are absent. |
| BOOK-05 | Mutual Booking Confirmation | Shared `BookingWorkspace` proposal approval logic | **Partial.** Current participant flags and same-version confirmation exist in simplified form; proposal change resets both flags. No robust stale-version/permission test is present in the audited component. Admin can simulate counterpart approval and this must remain visibly labelled as facilitator simulation, never independent consent. |
| BOOK-06 | Confirmed Booking Record & Lifecycle | `/hirer/bookings`, `/provider/bookings`, `/bookings/[bookingId]` → `BookingWorkspace` | **Partial.** Lists role-filtered bookings, agreed proposal details and a mutable history array. No explicit booking lifecycle timeline model or comprehensive in-progress/disputed/rescheduled state set. |
| BOOK-07 | Booking Reschedule Management | `/hirer/reschedule`, `/provider/reschedule` are placeholders; proposal UI embedded in `BookingWorkspace` | **Partial / route placeholders.** Proposal version increments and approvals reset; original confirmed proposal is overwritten, so original schedule is not retained as the active schedule/history snapshot until mutual acceptance. No explicit accept/decline/alternative/withdraw actions. |
| BOOK-08 | Booking Cancellation Management | Cancel action embedded in `BookingWorkspace` | **Incomplete.** Cancellation immediately changes status; no reason is collected, no eligibility rules are explicit, no confirmation step is present, and no cancellation history detail is structured. |
| BOOK-09 | Service Start & Completion Management | Completion controls embedded in `BookingWorkspace` | **Partial.** Provider can declare completion and hirer can confirm or raise an issue. Provider start declaration is absent; explicit issue flow is minimal and not linked to a case record. |
| BOOK-10 | Booking Issue & Dispute Management | No dedicated route/component found; `/safety/*` exists but is not evidenced as booking-linked case management | **Missing.** No booking-linked issue form, evidence/case link, case status, party response or authorized case workflow was found. Do not fabricate a new dispute process; map to approved safety/admin case flows. |
| BOOK-11 | Booking Payment Record Management | No payment record route/component or payment fields found in `Booking` type | **Missing.** No participant-reported amount, UPI/cash method, partial/full status or discrepancy record. Must remain a record only; no payment processing, verification, custody, gateway, wallet or escrow. |
| BOOK-12 | Booking Notifications & Reminders | `/notifications` → `NotificationsDemo`; `Notice` in shared state | **Partial/shared.** Recipient-scoped in-app notifications and read/unread state exist, but notification model does not identify booking, category, critical status or reminder/event history. Email is not a real delivery channel. |
| BOOK-13 | Booking History & Activity Timeline | History array rendered inside `BookingWorkspace` | **Partial.** Chronological text history is shown, but append-only guarantees, structured event metadata, role-based event visibility and admin audit access are not established. |

## Shared architecture and safety findings

1. Keep a single `SimulationProvider` and the existing `localStorage` persistence key. Extend types/actions compatibly; do not create a booking-only state provider.
2. Preserve separate direct-booking and requirement-application origins, with an explicit link from a selected application when the approved workflow creates a booking.
3. Store proposal versions as distinct records/snapshots or otherwise preserve prior versions. A new proposal must invalidate approvals on the new version only; an old approval must never confirm a newer version.
4. Keep the original confirmed schedule active until both participants approve a reschedule proposal.
5. Collect a cancellation reason and apply approved eligibility/confirmation behavior before setting `Cancelled`; do not add platform penalties.
6. Separate provider start/completion declarations, hirer completion confirmation/issue, and payment-record state.
7. Payment data is participant-reported UPI/cash only and is independent of completion.
8. Reviews must be gated on completed bookings, with each participant unable to see the other participant's individual feedback before the approved reveal/moderation stage.
9. Booking conversations and application conversations remain distinct even if they share messaging infrastructure.
10. Any local persistence failure must not be presented as a successful save. Preserve the existing simulation-only disclosure and do not imply live booking, payment, notification delivery or emergency response.

## Recommended implementation sequence

1. Establish a backward-compatible booking data model and immutable proposal/event snapshots inside the existing store.
2. Complete BOOK-01 creation and source linkage without merging application and booking flows.
3. Complete BOOK-02–BOOK-05 request response and mutual latest-version confirmation.
4. Complete BOOK-06–BOOK-08 lifecycle, mutual reschedule and reasoned cancellation.
5. Complete BOOK-09–BOOK-11 start/completion, issue/case linkage and participant-reported payment records.
6. Complete BOOK-12–BOOK-13 booking-linked notifications and append-only activity timeline.
7. Then connect role-specific Provider/Hirer screens and dashboard summaries to the same records; retain all Screen IDs in traceability.

**Audit status:** Complete for the routes, component and simulation types inspected. No code behavior changed. Build/runtime verification remains unavailable because the installed Next.js/Vitest executables are absent from the current partial `node_modules` directory.

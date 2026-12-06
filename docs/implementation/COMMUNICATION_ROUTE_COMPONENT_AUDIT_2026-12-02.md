# LOHYRA — Communication Route & Component Audit

**Date:** 2026-12-02  
**Scope:** COM-01–COM-05  
**Mode:** Inspection only; no application behavior or simulation state changed.

## Authority and constraints

This audit maps the existing integrated simulation application against the approved Communication section of `LOHYRA_Consolidated_Screen_Design_Handoff_V1.0` and the later Master Control constraints. The existing application must be extended, not replaced. Keep one shared `SimulationProvider`, its browser-local persistence, and the current persona-selection entry point. Do not add a database, backend, external messaging service, real delivery, or a second state system.

Booking conversations and application conversations are distinct source records and must remain distinct even if they reuse messaging UI. Message delivery remains local simulation content. The current implementation's `Message` type is booking-only; application messages are not represented in the current data model.

## Screen-by-screen traceability

| Screen ID | Approved responsibility | Existing route/component | Audit result | Required adaptation |
|---|---|---|---|---|
| COM-01 | Central Communication Inbox: booking/application conversation list, filters, unread/read counts, source/status filtering, report entry; participant-only visibility | `/communications` → `ConversationsDemo` (`src/components/simulation/conversations.tsx`) | **Partial** | Current page is a booking selector plus selected booking thread. It does not provide a unified list of booking and application conversations, source/status filters, unread counts/read state, or report entry. Admin sees all visible booking threads; participant scoping exists for booking participants. |
| COM-02 | Booking-linked private conversation with timeline, text composer, image/PDF attachment affordance, booking context/system updates, report entry | `/communications/booking` → `DemoModule` placeholder | **Missing / placeholder** | Replace placeholder with a booking-scoped conversation view using the shared simulation state. Enforce booking-participant visibility; retain local-only messaging and report affordance. Attachment behavior must remain simulated/local unless approved local-file handling is explicitly available. |
| COM-03 | Application-linked private conversation with timeline, text composer, image/PDF attachment affordance, application context/status, report entry | `/communications/application` → `DemoModule` placeholder | **Missing / placeholder** | Add an application-scoped thread distinct from booking conversations. Current `Message` records have only `bookingId`; no `applicationId` or application-thread linkage exists. Do not route application messages into booking threads. |
| COM-04 | Message attachment details: metadata, safe image/PDF preview/download, linked message/conversation context, authorized access and evidence preservation where reported | `/communications/attachments` → `DemoModule` placeholder | **Missing / placeholder** | Implement only after a local attachment representation and permission model are defined. Current `Message` type has no attachment metadata, file reference, or attachment ownership. No server upload/storage is present. |
| COM-05 | Communication reporting and controls: report form, own reports/status, message/conversation report submission, communication controls and moderation/evidence references | `/communications/controls` → `DemoModule` placeholder | **Missing / placeholder** | Implement local report records and participant-scoped report history only after aligning to the approved Safety/Admin case workflow. Current message model has no report linkage; existing moderation is a string list and does not represent communication reports/cases. Do not add unapproved block/mute behavior just because an old placeholder mentions it. |

## Existing implementation evidence

### Routes

- `src/app/communications/page.tsx` renders `ConversationsDemo`.
- `src/app/communications/booking/page.tsx` renders a `DemoModule` placeholder.
- `src/app/communications/application/page.tsx` renders a `DemoModule` placeholder.
- `src/app/communications/attachments/page.tsx` renders a `DemoModule` placeholder.
- `src/app/communications/controls/page.tsx` renders a `DemoModule` placeholder.
- `src/app/notifications/page.tsx` is a separate notifications surface and is not a substitute for COM-01–COM-05.

### Shared state and data model

- `src/lib/simulation/store.tsx` provides the existing single `SimulationProvider`, `update` callback, localStorage key `lohyra.simulation.v1`, and in-memory fallback. Preserve it.
- `src/lib/simulation/types.ts` defines `Message` as `{ id, bookingId, sender, text, time }`; there is no application-message source ID, attachment data, read state, or report ID.
- `src/lib/simulation/seed.ts` contains one seeded booking message. There are no seeded application conversation threads or attachment/report records.
- `src/components/simulation/conversations.tsx` filters bookings to the active persona (or all for admin), selects a booking, displays messages by `bookingId`, and allows a non-admin active persona to append local text messages. The screen does not list conversations independently, distinguish application threads, mark messages read, or provide report/attachment actions.
- `src/components/simulation/notifications.tsx` supports recipient-scoped notice visibility and mark-read. This is notification state, not conversation unread/read state.

## Cross-screen rules to preserve

1. COM-01 must list booking and application conversations as separate source types.
2. COM-02 and COM-03 may share a visual/thread component, but must retain distinct source IDs, permission checks, and navigation context.
3. Booking conversation visibility is limited to the booking participants, with only approved moderator access.
4. Application conversation visibility is limited to the application participants, with only approved moderator access.
5. Text and image/PDF are the approved attachment types in the handoff; exact file-size/type security limits are not recovered in this source set. Do not invent upload limits or imply server delivery.
6. Reporting and evidence references must align with COM-05, SAFE-04/SAFE-07, and ADM-10/ADM-11. Do not create a parallel case-management system.
7. Messages, reports, and attachments must remain local fictional demo records. No external delivery, production moderation, or guaranteed response is implied.

## Gaps / dependencies

- The current `Message` schema cannot represent application messages, attachments, per-recipient read state, or report linkage.
- The existing moderation string list is insufficient for structured communication reports and evidence references.
- Exact attachment preview/download behavior, file limits, retention rules, report statuses, and communication-control semantics are not fully specified in the recovered screen handoff. These must be resolved from approved technical specifications or existing Safety/Admin workflows before implementation; do not fabricate them.
- The current placeholder's mention of blocking/muting is not sufficient approval to add those controls.

## Outcome

COM-01 is **partially implemented**. COM-02–COM-05 are **placeholder-only**. The shared local simulation architecture can support the eventual work, but application-thread linkage, attachment representation, and structured communication-report records are missing. This audit makes no code or state changes.

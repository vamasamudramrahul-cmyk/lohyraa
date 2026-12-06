# Booking Activity and Notification Integration — 2026-12-02

## Scope

Implemented a focused integration slice in the existing simulation-only application. Booking lifecycle mutations now produce a shared activity event and a recipient-scoped notice. Rescheduling preserves the previously confirmed proposal separately while a new proposal awaits mutual approval.

## Changes

- Extended the existing `Booking` contract with optional `confirmedProposal`, preserving compatibility with stored version-1 records.
- Extended the shared activity event kind with `Booking updated`.
- Centralized booking-change side effects in the existing `SimulationProvider.updateBooking` operation. When status, proposal version, or review changes, it writes one shared activity event and a notice for the other booking participant.
- The notice includes the booking/service reference and directs the recipient to review the latest details in the demo workspace.
- When a confirmed booking is rescheduled, the old confirmed proposal is retained as `confirmedProposal`; the new proposal remains pending and does not replace the active schedule until both participants approve the same version.
- The booking workspace displays the previously confirmed schedule while a change is pending.
- Existing facilitator-controlled counterpart simulation remains explicitly labelled and is not represented as independent consent.

## Constraints preserved

- Existing `SimulationProvider`, `lohyra.simulation.v1` localStorage key, version-1 state envelope, seed identities/IDs, and local-only architecture.
- No database, backend, API, payment gateway, external messaging, or second state system.
- No change to the role selector or approved booking mutual-approval rule.

## Limitations

- Notice categorization, read-state automation, a complete booking activity timeline, cancellation-reason capture, payment records, and structured dispute/case workflows remain outstanding.
- Legacy records without `confirmedProposal` remain valid; their current proposal is treated as the prior schedule when a confirmed booking is first rescheduled.
- Build, TypeScript, automated test and browser interaction verification are not claimed until the missing toolchain is available.

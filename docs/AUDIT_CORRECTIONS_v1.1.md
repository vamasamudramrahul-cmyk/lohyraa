# Independent Audit Findings — v1.1 Correction Matrix

| Audit finding | v1.1 action | Status |
|---|---|---|
| Provider IDs inconsistent across discovery/personas/profiles/bookings | Shared canonical provider catalogue and route-aware profiles; direct bookings use actual provider ID | Corrected in source; runtime test pending |
| No applicant-to-booking conversion | Hirer selects an application; linked booking created with application ID | Implemented in source; runtime test pending |
| Booking actions not bound to active participant | Participant role and ID checks; moderator separated from participant actions | Corrected in source; runtime test pending |
| Weak booking transition guards | Explicit allowed states for approval, reschedule, cancel, completion, issue and review | Corrected in source; runtime test pending |
| Profile report not in moderation queue | Reports append to shared simulation moderation state | Corrected in source; runtime test pending |
| Conversations show unrelated bookings | Filter to active persona's bookings; admin view read-only | Corrected in source; runtime test pending |
| 25 static DemoModule routes in v1.0 | All remain explicitly informational placeholders; removed pretend interactive selection controls | Transparent limitation; not implemented |
| Dashboards use static figures | Existing notes clearly label them illustrative and not live counts/traction | Documented limitation |
| No package lockfile | Offline npm cache did not contain dependencies; lockfile not generated | Open |
| Route count discrepancy | Inventory confirmed 48 `page.tsx` files | Corrected in documentation |
| Build, Vitest and browser checks not run | Syntax-only validation repeated; runtime checks remain pending | Open |

## Guided investor walkthrough boundary

Use only operational journeys linked from `/workspace` and `/investor`. Informational placeholder routes are not part of the live walkthrough. A route existing in Next.js is not evidence that its feature is operational.

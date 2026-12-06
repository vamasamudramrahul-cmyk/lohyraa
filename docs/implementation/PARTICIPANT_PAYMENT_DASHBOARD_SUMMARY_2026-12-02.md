# Participant-Reported Payment Dashboard Summary — 2026-12-02

## Scope
Added a read-only payment-entry summary to Provider and Hirer dashboards using the existing shared simulation state.

## Behaviour
- Counts payment entries linked to bookings where the active persona is the Provider or Hirer.
- Separates the count of entries reported as `Paid` from entries reported as `Pending`.
- Links the Hirer summary to bookings; the Provider dashboard already exposes booking management.
- Does not aggregate money, infer earnings, reconcile duplicate reports, or treat participant declarations as verified transactions.
- Does not change booking prices, payment-entry creation, payment statuses, persistence, or Admin controls.

## Verification
- Added selector tests for participant booking scope and zero-entry state.
- Syntax and manifest checks recorded in the implementation log.
- Full build, project-wide type-check, complete Vitest run and browser QA remain pending until dependencies are available.

# Requirement → Application → Conversation → Shortlist Workflow

Date: 2026-12-02

## Defect corrected

The requirement detail screen previously treated selecting an applicant as an immediate booking-creation action. It marked one application Accepted, declined the others, closed the requirement, and inserted a booking with a hard-coded date/time. This bypassed the approved distinction between application shortlisting and the separately negotiated, mutually approved booking workflow.

## Implemented behaviour

- Hirer requirement owners and the Admin demo persona can shortlist an application.
- Shortlisting changes only that application to `Shortlisted`; other applications remain unchanged and the requirement remains `Open`.
- The shortlisted Provider receives a local demo notification and an activity event.
- Existing application conversations remain available through the shared conversations screen.
- Shortlisting does not create a booking, set a schedule or price, decline other applicants, close the requirement, or confirm a service.
- A booking remains a separate workflow and must follow the existing two-party approval rules.
- Unauthorized actors, closed requirements, declined applications and repeated shortlist actions do not mutate state.

## Files changed

- `src/components/hirer/requirement-detail.tsx`
- `src/lib/simulation/application-workflow.ts`
- `src/lib/simulation/application-workflow.test.ts`
- `src/lib/simulation/types.ts`

## Verification status

Focused regression tests were added for successful shortlisting, no booking creation, requirement remaining open, owner authorization, declined applications and closed requirements. Test execution and full project QA must be reported separately after the required local dependencies are available.

No database, backend, production authentication, payment handling or external messaging was introduced.

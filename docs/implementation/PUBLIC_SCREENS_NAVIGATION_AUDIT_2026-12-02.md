# LOHYRA Public Screens & Navigation Audit — 2026-12-02

## Scope
Read-only audit of the public entry, informational routes, Investor overview, and navigation destinations. Existing simulation architecture and the approved Provider/Hirer/Admin persona selector are preserved. No application code was changed in this audit.

## Route and component findings

| Route | Current implementation | Finding / disposition |
|---|---|---|
| `/` | `DemoEntry` | Approved public entry route currently renders the existing demo persona selector. Preserve its appearance and behavior; do not replace it with a new marketing homepage without authorization. |
| `/demo` | `DemoEntry` | Preserved simulation persona chooser; not authentication. |
| `/explore` | `DiscoveryPage` | Existing Provider discovery/results experience (PUB-03). Do not repurpose for PUB-02. |
| `/how-it-works` | Static approved content | PUB-06 content is present. Hirer “Explore Services” panel is text-only because destination route is unresolved. Provider CTA points to `/demo`. Mutual booking approval explanation is present. |
| `/about` | `DemoModule` | Informational placeholder. Visual proposal pending approval (PUB-05). Do not invent approved design/content. |
| `/safety-trust` | `DemoModule` | Informational placeholder. Visual proposal pending approval (PUB-07); keep informational only and do not add operational workflows here. |
| `/help` | `DemoModule` | Informational placeholder. FAQ content, support form fields, labels, validation and success copy remain unapproved/unavailable (PUB-08). Do not fabricate a contact workflow. |
| `/investor` | `InvestorOverview` | Ten traceable sections INV-01–INV-10 present. Counts are explicitly fictional mutable browser records. Investor contact destination intentionally absent. |

## Navigation and scope controls

1. The Investor overview link is in the `DemoEntry` footer, consistent with the footer-only decision.
2. The Provider/Hirer/Admin selector remains the simulation persona chooser and is not authentication.
3. `/explore` must remain mapped to the existing provider discovery/results experience.
4. PUB-02 Explore Services requires its own route. Candidate `/services` and `/explore-services` have appeared in planning, but neither is approved. Do not wire category/search navigation until CHAT 00 resolves the route.
5. Do not introduce mobile redesign/reflow; retain existing desktop scope and responsive safeguards.
6. Do not add public phone numbers, email addresses, exact residential addresses, unapproved locality names, real verification claims, guaranteed safety claims, or unsupported business-performance claims.

## Approval dependencies

- **PUB-02:** Route destination for Explore Services is unresolved. This is a blocking navigation decision, not a coding guess.
- **PUB-05:** About Us visual proposal requires approval before replacing the placeholder.
- **PUB-07:** Safety & Trust visual proposal requires approval before replacing the placeholder. Content must remain informational and accurately describe simulation limits.
- **PUB-08:** Help & Contact requires approved FAQ content and exact support-form fields, labels, validation and success copy. No invented form should be implemented.

## Completion assessment

- Investor overview: content structure present; no contact destination by approved constraint.
- How It Works: approved content present; Explore Services CTA destination remains unresolved.
- About, Safety & Trust, Help & Contact: known placeholders remain intentionally blocked by approval/content dependencies.
- Public navigation: partial; route conflict is isolated and documented.

## Next action
Request only the outstanding decisions/approvals from the project owner. Once supplied, implement the approved public screens and route wiring without changing the existing persona selector or `/explore` mapping. Then proceed to final integrated build, automated tests and browser walkthrough.

## Verification note
This is a source inspection audit. It does not establish successful Next.js build, TypeScript checking, automated tests, or browser behavior. Those remain pending until project dependencies are available and tests are run.

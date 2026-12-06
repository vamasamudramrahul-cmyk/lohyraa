# LOHYRA — Simulation-only Investor MVP

LOHYRA is a simulation-only, navigable investor demonstration for a hyperlocal gig economy for women.

## Run locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

No PostgreSQL, migrations, paid APIs, external service credentials or third-party subscriptions are required.

## Simulation model

- Fictional personas: 12 providers, 6 hirers and one clearly labelled simulated moderator.
- Browser-managed demo state stored in `localStorage` where available.
- Seed data is restored if browser storage is unavailable or the user resets the demo.
- No real authentication, identity verification, database persistence, payment processing, real-time communication, external notification delivery or emergency dispatch.
- Booking counterpart approval is explicitly simulated.
- No actual SOS dispatch or trusted-contact notification occurs.

## Investor journeys

Demo persona selection, provider discovery and route-specific profiles, hirer requirements, provider applications, applicant selection and linked booking creation, guarded booking proposal versions, facilitator-controlled counterpart approval, rescheduling, cancellation, completion, reviews, persona-filtered conversations, notifications, trusted contacts, manual safety records, profile-report moderation and investor overview.

## Route coverage

The source contains 48 App Router page files. 24 routes are explicitly labelled informational placeholders and are excluded from the guided investor walkthrough. Use `/workspace` and `/investor` to access the operational demo journeys.\n\n## Important limitations

The local browser state is not a database and does not synchronize across devices or browsers. Clearing browser storage resets the demonstration. All personas, listings, reviews, notifications and activity are fictional. The admin screen is a UI demonstration, not a secured administrative console.

## v1.1 audit corrections

Provider identities now share one canonical catalogue; selecting an application creates a linked booking; booking actions validate the active participant and workflow state; profile reports enter the local moderation queue; conversations are persona-filtered; and the investor overview is a functional guided screen. Remaining 24 informational routes are visibly labelled placeholders and excluded from the guided walkthrough.

## Technology

Next.js App Router, TypeScript, React and Tailwind CSS. No external API is required.


## v1.1.1 simulation ownership and profile corrections

- Expanded the canonical fictional provider catalogue to twelve distinct profiles, evenly representing Home Tuition, Tailoring, Cooking and Beauty Services (three each).
- Added persona ownership to trusted contacts and safety records. Safety views and the three-contact limit are scoped to the active persona; setting a new primary contact clears the prior primary only for that persona.
- Added recipient ownership to simulated notifications. Notification views and read-state updates are restricted to the active recipient.
- Legacy local-storage records without ownership metadata are not shown in another persona's view; reset demo data to restore the updated owned seed examples.
- Added focused ownership and provider-catalogue regression tests.

## v1.1.1 final correction

- Each canonical fictional provider now has multiple distinct service entries; the public profile renders the full service list and the provider workspace supports adding service examples.
- Corrected the primary-contact regression test to call the existing two-argument helper contract. No helper implementation change was needed.

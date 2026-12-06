# PickleHausTT Website Demo

RS Tech Group is building this prospective-client concept. It explores an interactive website and simulated court-booking flow for an indoor pickleball club in Chaguanas, Trinidad and Tobago.

## Development

Use Bun 1.4.3 (see package.json) and Node.js 20.9 or later.

~~~sh
bun install --frozen-lockfile
bun run dev
~~~

Open http://localhost:3000.

~~~sh
bun run lint
bun run typecheck
bun run build
~~~

## Project layout

- app/ contains the App Router entry point, layout, and global Tailwind CSS styles.
- components/booking/ holds the booking interface, components/sections/ holds page sections, and components/ui/ holds shared interface elements.
- data/ holds business information and illustrative booking and gallery data.
- lib/ holds shared domain logic.
- public/ holds local static assets.

The stack uses Next.js, TypeScript, Tailwind CSS v4, Lucide React and Motion for React. GSAP remains optional for scroll-driven effects that warrant it.

## Demonstration scope

The website concept is by RS Tech Group. This is a prospective presentation and has no affiliation or approval implied. Dates, courts, times, and session lengths in the booking flow are illustrative. The demo does not send booking requests, accept payments, or create reservations.

Confirm operational status, genuine availability, court inventory and pricing, and permission to use business imagery before any official launch.

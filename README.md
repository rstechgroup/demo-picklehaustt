# PickleHausTT Website Demo

This is a prospective-client website concept by RS Tech Group. It explores an interactive website and simulated court-booking flow for an indoor pickleball club in Chaguanas, Trinidad and Tobago.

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

## What's on the page

A single page with five sections, plus a header and footer:

1. **Hero**: editorial split layout. The photo wipes in, the headline rises from line masks, then court lines draw a frame and a ball drops into the corner.
2. **Interactive court booking** (`#book`): the main feature. Date → court → time → duration → live summary → preview modal.
3. **The PickleHaus experience** (`#experience`): Play, Connect and Experience panels that expand on hover or focus on desktop and stack on mobile.
4. **The Haus is coming to life** (`#gallery`): topics of the club's public updates, plus a crossfading gallery with thumbnails, arrows and keyboard support.
5. **Visit** (`#visit`): location, advertised hours, Waze directions and an Instagram link.

### Booking demo behaviour

- Calendar: past dates and dates beyond a 60-day window are disabled. Keyboard: arrows, Home/End, PageUp/PageDown, Enter/Space.
- Courts, time slots and durations are native radio groups, so arrow keys and screen readers work without extra code.
- Each slot is shown as available, selected or unavailable, with a reason: taken, already passed (today), would run past the advertised 10 PM close, or would clash with the next booking.
- Durations that don't fit the chosen time are disabled. If a later change makes the chosen time invalid, it is cleared and a notice explains why.
- The summary updates live. "Preview Booking" opens a focus-trapped modal (Escape, close button, backdrop, "Edit selection") that clearly says nothing has been reserved.
- On phones, a sticky bar keeps "Preview" one tap away while the booking section is on screen.
- "Today" is read on the client in Trinidad and Tobago time.

## Project layout

- `app/`: App Router entry, layout (fonts, metadata) and global Tailwind v4 theme.
- `components/sections/`: header, the five sections and the footer.
- `components/booking/`: booking flow (calendar, court, slot and duration pickers, summary, preview modal).
- `components/ui/`: shared pieces (reveal and masked-heading motion, buttons, court SVG, wordmark).
- `data/`: business details (`business.ts`), illustrative booking data (`booking.ts`), copy and gallery content (`content.ts`), and image registry and provenance (`images.ts`).
- `lib/`: types, booking rules and availability (`booking.ts`), motion tokens and hooks.

The stack is Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Lucide React and Motion for React. GSAP was not needed: Motion covers every effect, including scroll-linked parallax, so it was left out to keep the bundle small.

Motion respects `prefers-reduced-motion` through `MotionConfig reducedMotion="user"` (transform and layout animation are skipped, fades remain), and CSS transitions and smooth scrolling are disabled under the same preference.

See [ASSETS.md](ASSETS.md) for image provenance and [CONTENT-NOTES.md](CONTENT-NOTES.md) for what is verified, what is illustrative and what still needs the owner's confirmation.

## Demonstration scope

The website concept is by RS Tech Group. This is a prospective presentation and has no affiliation or approval implied. Dates, courts, times, and session lengths in the booking flow are illustrative. The demo does not send booking requests, accept payments, or create reservations.

Confirm operational status, genuine availability, court inventory and pricing, and permission to use business imagery before any official launch.

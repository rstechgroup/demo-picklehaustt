# Content notes: what's verified, what's illustrative, what's missing

## Sources

Business facts come from the project brief, which drew on PickleHausTT's public Instagram profile (`@picklehaustt`) and a Waze share link. When this concept was built (6 December 2026), the Instagram profile required a login and couldn't be re-checked, so the facts below are **as supplied in the brief** and still need the owner's confirmation.

## Used on the site, as stated in the brief

| Fact | Where | Notes |
| --- | --- | --- |
| Name: PickleHausTT / PickleHaus | Throughout | |
| Indoor pickleball club | Hero, Experience | |
| Chaguanas, Trinidad and Tobago | Hero, Visit, Footer | No street address is shown. |
| Tagline: "Where sport meets social." | Hero, Experience, Footer | |
| Hours: Daily, 9 AM–10 PM | Hero, Visit, Booking rules | Always labelled "advertised". The booking demo stops sessions running past 10 PM. |
| Instagram URL | Header menu, Gallery, Visit, Footer, Modal | https://www.instagram.com/picklehaustt/ |
| Waze link | Visit | https://waze.com/ul/hd9u7g1bng |
| Topics of public updates: announcement, construction, court painting, sunset views, coming soon | Gallery section | Presented as topics only, illustrated with stock photos. |

## Illustrative demo content (not business facts)

All of it lives in `data/` so it can be replaced without touching components.

- **Courts 1–3** (`data/booking.ts`): sample courts, labelled "Illustrative court" and "sample". The real court count is unknown.
- **Time slots** (`data/booking.ts`): 9 AM, 11 AM, 2 PM, 4 PM, 6 PM, 8 PM and 9 PM. The 9 PM slot is there to show the closing-time rule.
- **Durations**: 60, 90 and 120 minutes.
- **Availability**: generated deterministically from date, court and slot (`lib/booking.ts`), with about 30% of slots shown as taken. It is not real.
- **Booking window**: today plus 60 days.
- **Booking preview**: always says "Preview only — not reserved". Nothing is sent, stored or charged.
- **Gallery captions**: describe the topics of public updates. Images are stock.
- **Experience copy**: general descriptions of pickleball and of the "sport meets social" positioning. No facilities are claimed.

## Deliberately not stated (needs confirmation from PickleHausTT)

- Operational status and official opening date. The site says "Coming to life" and "Opening — date TBA".
- Number of courts, court names and layout.
- Prices, memberships, packages and payment methods.
- Phone, WhatsApp, email and street address.
- Equipment rental, coaching, leagues, tournaments and events.
- Food, drink, lounge or other amenities.
- Real availability and booking policy (cancellations, minimum duration, booking window).
- Official logo, brand colours and typography. The palette is the brief's proposed palette (Court Orange `#F47735`, Court Blue `#2466A0`, Deep Navy `#14283D`, Off White `#F7F7F2`, Ice Blue `#DCEAF0`), not verified brand colours.
- Permission to use Instagram photography.
- Whether the "Daily, 9 AM–10 PM" hours are current.

## Positioning and disclaimers on the site

- Booking section heading area and fine print: "Interactive Booking Demo" plus a demo-content notice.
- Modal: "This is a website demonstration. No court has been reserved…"
- Footer: "This is a prospective website concept… It was not commissioned or approved by PickleHausTT", plus the credit "Website concept by RS Tech Group."
- Page metadata sets `robots: noindex, nofollow`, so the concept is not indexed if it is ever hosted.

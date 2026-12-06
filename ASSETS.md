# Asset provenance

All photography on this site is **licensed illustrative stock**. None of it shows the PickleHausTT facility, its staff, members or construction. Each image carries an on-page label ("Illustrative photo" or "Illustrative image") and a credit.

No PickleHausTT Instagram photos, logo or other brand assets are used: permission to use them hasn't been given, and the Instagram profile was behind a login wall when this concept was built (6 December 2026).

## Licence

Every photo is free to use under the [Unsplash License](https://unsplash.com/license): commercial and non-commercial use, no permission required, attribution appreciated but not required. Each photo page was checked to confirm it is a free Unsplash photo, not an Unsplash+ photo.

Images are **served locally** from `public/images/`. Each was downloaded once from `images.unsplash.com` as a 2000px-wide JPEG on 6 December 2026, after the hotlinked versions showed as broken in a local dev browser. The site now never depends on Unsplash being reachable. They are statically imported in `data/images.ts` (real dimensions plus blur placeholder) and resized by the Next.js image optimiser. `next.config.ts` allows no remote image hosts. Each entry keeps its original `remoteUrl` for provenance.

The source of truth is `data/images.ts`.

## Photos used

Local files are named after their key: for example, `heroIndoorRally` is `public/images/hero-indoor-rally.jpg`. Total size is about 5 MB.

| Key in `data/images.ts` | Where it appears | Subject | Photographer | Source |
| --- | --- | --- | --- | --- |
| `heroIndoorRally` | Hero | Player at the net on a blue indoor pickleball court | Bhong Bahala | [G1wsLgui0wM](https://unsplash.com/photos/woman-playing-pickleball-hitting-a-yellow-ball-G1wsLgui0wM) |
| `forehandDrive` | Experience: Play | Player lunging to drive a forehand | eedgar ivann | [tn98VMfWXEs](https://unsplash.com/photos/man-playing-pickleball-on-a-court-tn98VMfWXEs) |
| `aerialDoubles` | Experience: Connect | Aerial view of two courts with players | Brian Zajac | [2dVsYgcdU2U](https://unsplash.com/photos/aerial-view-of-people-playing-pickleball-on-courts-2dVsYgcdU2U) |
| `courtsAtNight` | Experience: Experience | Floodlit courts at night, aerial | Brian Zajac | [YIIvX8SIr-U](https://unsplash.com/photos/illuminated-pickleball-courts-at-night-surrounded-by-trees-YIIvX8SIr-U) |
| `freshLines` | Gallery: "Court painting" theme | Ball on freshly lined court surface | Laura Tang | [9AwSPN41C8U](https://unsplash.com/photos/pickleball-on-blue-and-green-court-9AwSPN41C8U) |
| `courtsTakingShape` | Gallery: "Construction progress" theme | Empty courts behind a fence | Brian Zajac | [cNuo2I6bznQ](https://unsplash.com/photos/outdoor-pickleball-courts-surrounded-by-trees-and-grass-cNuo2I6bznQ) |
| `goldenHourPaddle` | Gallery: "Sunset views" theme | Paddle in late-afternoon light | Tuaans | [hOo4Annak80](https://unsplash.com/photos/pickleball-paddle-leaning-against-wall-with-sunlight-hOo4Annak80) |
| `orangeBalls` | Gallery: "Pickleball equipment" theme | Two orange balls on a paddle | Leo_Visions | [micIY9KIPdA](https://unsplash.com/photos/two-orange-pickleball-balls-resting-on-a-paddle-micIY9KIPdA) |
| `paddleAndBalls` | Gallery: "Coming soon" theme | Red paddle and balls by the net | Brendan Sapp | [l5UX-BuRc3E](https://unsplash.com/photos/pickleball-paddle-and-balls-on-court-l5UX-BuRc3E) |

Selection rules applied: pickleball subjects only (tennis, padel and badminton results were excluded, including photos Unsplash titles as "tennis"); no watermarks; a court-branding shot was excluded. One exception: `paddleAndBalls` shows a manufacturer's name printed on the paddle. Swap it out if the club would rather not show third-party equipment brands.

## Other visuals

- **Wordmark**: a typographic stand-in set in Archivo (`components/ui/Wordmark.tsx`). It is not the PickleHaus logo; swap it in once the club supplies its logo.
- **Court graphics** (booking cards, preview modal): original SVG drawn to regulation pickleball proportions (`components/ui/CourtGraphic.tsx`).
- **Location graphic** (Visit section): original abstract SVG. It is not a map and encodes no coordinates.
- **Instagram glyph**: simple original outline icon (Lucide v1 no longer ships brand icons).
- **Fonts**: Archivo and Inter via `next/font/google` (SIL Open Font License), self-hosted at build time.

## Swapping in authentic assets

1. Get written permission from PickleHausTT for each photo or logo.
2. Add the files to `public/images/`.
3. Update the imports and entries in `data/images.ts`, setting accurate alt text, and remove the "illustrative" labels where a photo genuinely shows the facility.

import type { ImageAsset } from "@/lib/types";
import heroIndoorRallyJpg from "@/public/images/hero-indoor-rally.jpg";
import forehandDriveJpg from "@/public/images/forehand-drive.jpg";
import paddleAndBallsJpg from "@/public/images/paddle-and-balls.jpg";
import freshLinesJpg from "@/public/images/fresh-lines.jpg";
import orangeBallsJpg from "@/public/images/orange-balls.jpg";
import aerialDoublesJpg from "@/public/images/aerial-doubles.jpg";
import courtsAtNightJpg from "@/public/images/courts-at-night.jpg";
import courtsTakingShapeJpg from "@/public/images/courts-taking-shape.jpg";
import goldenHourPaddleJpg from "@/public/images/golden-hour-paddle.jpg";

/**
 * Licensed illustrative photography.
 *
 * Every image below is free to use under the Unsplash License
 * (https://unsplash.com/license). Each was downloaded once from
 * images.unsplash.com at 2000px wide and is served locally from
 * public/images/, so the site never depends on Unsplash being reachable.
 * Static imports give next/image the real dimensions and a blur placeholder.
 *
 * None of them shows the PickleHausTT facility, its people or its
 * construction. See ASSETS.md for full provenance.
 */
const unsplash = (photo: string) => `https://images.unsplash.com/${photo}`;

export const images = {
  heroIndoorRally: {
    id: "G1wsLgui0wM",
    src: heroIndoorRallyJpg,
    remoteUrl: unsplash("photo-1777382141987-0ced0ce64210"),
    alt: "A player crouches at the net on a blue indoor pickleball court, paddle ready as a yellow ball flies towards her.",
    photographer: "Bhong Bahala",
    photographerUrl: "https://unsplash.com/@bhongbahala10",
    sourceUrl:
      "https://unsplash.com/photos/woman-playing-pickleball-hitting-a-yellow-ball-G1wsLgui0wM",
    license: "Unsplash License",
    illustrative: true,
  },
  forehandDrive: {
    id: "tn98VMfWXEs",
    src: forehandDriveJpg,
    remoteUrl: unsplash("photo-1756477558468-b3e485757470"),
    alt: "A pickleball player lunges low across a green and blue court to drive a forehand.",
    photographer: "eedgar ivann",
    photographerUrl: "https://unsplash.com/@eedgarivann",
    sourceUrl:
      "https://unsplash.com/photos/man-playing-pickleball-on-a-court-tn98VMfWXEs",
    license: "Unsplash License",
    illustrative: true,
  },
  paddleAndBalls: {
    id: "l5UX-BuRc3E",
    src: paddleAndBallsJpg,
    remoteUrl: unsplash("photo-1659318006095-4d44845f3a1b"),
    alt: "A red pickleball paddle rests on four neon-yellow balls on a blue court in front of the net.",
    photographer: "Brendan Sapp",
    photographerUrl: "https://unsplash.com/@hypelights",
    sourceUrl:
      "https://unsplash.com/photos/pickleball-paddle-and-balls-on-court-l5UX-BuRc3E",
    license: "Unsplash License",
    illustrative: true,
  },
  freshLines: {
    id: "9AwSPN41C8U",
    src: freshLinesJpg,
    remoteUrl: unsplash("photo-1711996151738-657bd95b7cdb"),
    alt: "A yellow pickleball sits where crisp white lines meet on a blue and green court surface.",
    photographer: "Laura Tang",
    photographerUrl: "https://unsplash.com/@lauratang",
    sourceUrl:
      "https://unsplash.com/photos/pickleball-on-blue-and-green-court-9AwSPN41C8U",
    license: "Unsplash License",
    illustrative: true,
  },
  orangeBalls: {
    id: "micIY9KIPdA",
    src: orangeBallsJpg,
    remoteUrl: unsplash("photo-1779209219080-2aa0a5c9df29"),
    alt: "Close-up of two orange perforated pickleballs resting on the face of a paddle.",
    photographer: "Leo_Visions",
    photographerUrl: "https://unsplash.com/@leo_visions_",
    sourceUrl:
      "https://unsplash.com/photos/two-orange-pickleball-balls-resting-on-a-paddle-micIY9KIPdA",
    license: "Unsplash License",
    illustrative: true,
  },
  aerialDoubles: {
    id: "2dVsYgcdU2U",
    src: aerialDoublesJpg,
    remoteUrl: unsplash("photo-1778180883969-073d6361fea3"),
    alt: "Aerial view of two pickleball courts with players spread across both, framed by trees.",
    photographer: "Brian Zajac",
    photographerUrl: "https://unsplash.com/@brianzajac",
    sourceUrl:
      "https://unsplash.com/photos/aerial-view-of-people-playing-pickleball-on-courts-2dVsYgcdU2U",
    license: "Unsplash License",
    illustrative: true,
  },
  courtsAtNight: {
    id: "YIIvX8SIr-U",
    src: courtsAtNightJpg,
    remoteUrl: unsplash("photo-1778180883807-19962eda4d99"),
    alt: "Aerial view of two pickleball courts glowing under floodlights at night.",
    photographer: "Brian Zajac",
    photographerUrl: "https://unsplash.com/@brianzajac",
    sourceUrl:
      "https://unsplash.com/photos/illuminated-pickleball-courts-at-night-surrounded-by-trees-YIIvX8SIr-U",
    license: "Unsplash License",
    illustrative: true,
  },
  courtsTakingShape: {
    id: "cNuo2I6bznQ",
    src: courtsTakingShapeJpg,
    remoteUrl: unsplash("photo-1778180883944-9b8403391d85"),
    alt: "A wide view of empty pickleball courts behind a low fence, surrounded by trees and grass.",
    photographer: "Brian Zajac",
    photographerUrl: "https://unsplash.com/@brianzajac",
    sourceUrl:
      "https://unsplash.com/photos/outdoor-pickleball-courts-surrounded-by-trees-and-grass-cNuo2I6bznQ",
    license: "Unsplash License",
    illustrative: true,
  },
  goldenHourPaddle: {
    id: "hOo4Annak80",
    src: goldenHourPaddleJpg,
    remoteUrl: unsplash("photo-1763184978560-c8b64e7ee29b"),
    alt: "A pickleball paddle leans against a wall, caught in a slanting beam of late-afternoon sunlight.",
    photographer: "Tuaans",
    photographerUrl: "https://unsplash.com/@tuaans_",
    sourceUrl:
      "https://unsplash.com/photos/pickleball-paddle-leaning-against-wall-with-sunlight-hOo4Annak80",
    license: "Unsplash License",
    illustrative: true,
  },
} satisfies Record<string, ImageAsset>;

export const allImages: ImageAsset[] = Object.values(images);

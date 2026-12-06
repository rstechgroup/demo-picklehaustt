import type { ExperiencePillar, GalleryItem } from "@/lib/types";
import { images } from "./images";

export const experiencePillars: ExperiencePillar[] = [
  {
    id: "play",
    index: "01",
    title: "Play",
    kicker: "Quick to learn. Hard to put down.",
    body: "Pickleball blends the reflexes of table tennis with the court-craft of tennis on a smaller court, so rallies come fast and newcomers are in the game from the first serve. Indoors, conditions stay the same from first point to last — no glare, no wind, no rain stopping play.",
    image: images.forehandDrive,
  },
  {
    id: "connect",
    index: "02",
    title: "Connect",
    kicker: "Four players. One kitchen line.",
    body: "Doubles sits at the heart of pickleball, and it is a game played at conversation distance. PickleHausTT has put community at the centre of its story from the very first post — a place to find a partner, a rival or a regular Thursday crew.",
    image: images.aerialDoubles,
  },
  {
    id: "experience",
    index: "03",
    title: "Experience",
    kicker: "Where sport meets social.",
    body: "The promise is bigger than a booking. It is the buzz of a tight rally, a crowd cheering a long point and the pull to stay for one more game. The full PickleHaus experience is still being revealed — follow along as it comes together.",
    image: images.courtsAtNight,
  },
];

/**
 * Gallery themes mirror the topics PickleHausTT has publicly posted about
 * (per the project brief). The photos are licensed stock chosen to represent
 * each theme; none of them shows the real site.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "lines",
    theme: "Court painting",
    title: "Fresh lines",
    caption:
      "Updates have shown the courts being painted — the moment a slab becomes a place to play.",
    image: images.freshLines,
  },
  {
    id: "build",
    theme: "Construction progress",
    title: "Taking shape",
    caption:
      "Progress posts have followed the build from groundwork towards finished courts.",
    image: images.courtsTakingShape,
  },
  {
    id: "golden-hour",
    theme: "Sunset views",
    title: "Golden hour",
    caption:
      "Sunsets over the site have featured in the feed — a glimpse of the evening atmosphere to come.",
    image: images.goldenHourPaddle,
  },
  {
    id: "gear",
    theme: "Pickleball equipment",
    title: "Game-ready",
    caption:
      "Paddles, balls and a net: the essentials of a sport built for quick starts and long rallies.",
    image: images.orangeBalls,
  },
  {
    id: "soon",
    theme: "Coming soon",
    title: "Almost serve time",
    caption:
      "‘Coming soon’ is the latest word. No opening date has been announced yet.",
    image: images.paddleAndBalls,
  },
];

/** Topics PickleHausTT's public updates have covered, in broad order. */
export const updateMilestones = [
  { id: "intro", label: "The announcement", done: true },
  { id: "construction", label: "Construction", done: true },
  { id: "painting", label: "Court painting", done: true },
  { id: "soon", label: "Coming soon", done: true },
  { id: "opening", label: "Opening — date TBA", done: false },
] as const;

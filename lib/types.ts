/** Shared domain types for the PickleHausTT website demo. */

import type { StaticImageData } from "next/image";

export type SourceStatus =
  /** Publicly stated by the business (Instagram / Waze) per the project brief. */
  | "public"
  /** Created for this demonstration; not a business fact. */
  | "illustrative";

export interface BusinessInfo {
  name: string;
  shortName: string;
  type: string;
  tagline: string;
  location: {
    area: string;
    country: string;
    /** Waze share link supplied in the brief. No coordinates or street address are known. */
    wazeUrl: string;
  };
  hours: {
    label: string;
    /** 24h clock, minutes from midnight. */
    openMinutes: number;
    closeMinutes: number;
    status: SourceStatus;
    note: string;
  };
  instagram: {
    handle: string;
    url: string;
  };
}

export interface Court {
  id: string;
  name: string;
  /** Short descriptor used on the selection card. Purely illustrative. */
  descriptor: string;
  /** CSS colour used for the court graphic's playing surface. */
  surface: string;
  /** CSS colour used for the court graphic's surround. */
  surround: string;
  status: "illustrative";
}

export interface TimeSlot {
  id: string;
  /** Minutes from midnight. */
  start: number;
}

export interface SessionDuration {
  minutes: number;
  label: string;
}

/** Why a slot cannot be chosen right now. */
export type SlotBlockReason = "booked" | "passed" | "closing" | "overlap";

export interface SlotState {
  slot: TimeSlot;
  available: boolean;
  reason?: SlotBlockReason;
}

export interface BookingSelection {
  /** ISO calendar date, YYYY-MM-DD, in the visitor's local time. */
  date: string | null;
  courtId: string | null;
  slotId: string | null;
  durationMinutes: number;
}

export type BookingStatus = "incomplete" | "ready";

export interface ImageAsset {
  id: string;
  /** Local file in public/images, statically imported (carries width, height and blur). */
  src: StaticImageData;
  /** Original file on images.unsplash.com, kept for provenance only. */
  remoteUrl: string;
  alt: string;
  photographer: string;
  photographerUrl: string;
  sourceUrl: string;
  license: "Unsplash License";
  /** Always true: no image depicts the actual PickleHausTT facility. */
  illustrative: true;
}

export interface GalleryItem {
  id: string;
  /** Topic PickleHausTT has publicly shared updates about. */
  theme: string;
  title: string;
  caption: string;
  image: ImageAsset;
}

export interface ExperiencePillar {
  id: string;
  index: string;
  title: string;
  kicker: string;
  body: string;
  image: ImageAsset;
}

export interface NavItem {
  id: string;
  label: string;
  href: `#${string}`;
}

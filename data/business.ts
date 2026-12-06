import type { BusinessInfo, NavItem } from "@/lib/types";

/**
 * Business details supplied in the project brief, sourced from PickleHausTT's
 * public Instagram profile and Waze link. The Instagram profile was behind a
 * login wall when this demo was built, so these could not be re-verified.
 * See CONTENT-NOTES.md for what still needs the owner's confirmation.
 */
export const business: BusinessInfo = {
  name: "PickleHausTT",
  shortName: "PickleHaus",
  type: "Indoor pickleball club",
  tagline: "Where sport meets social.",
  location: {
    area: "Chaguanas",
    country: "Trinidad and Tobago",
    wazeUrl: "https://waze.com/ul/hd9u7g1bng",
  },
  hours: {
    label: "Daily, 9 AM–10 PM",
    openMinutes: 9 * 60,
    closeMinutes: 22 * 60,
    status: "public",
    note: "Advertised on Instagram. Opening status not yet confirmed.",
  },
  instagram: {
    handle: "@picklehaustt",
    url: "https://www.instagram.com/picklehaustt/",
  },
};

export const agency = {
  name: "RS Tech Group",
  credit: "Website concept by RS Tech Group.",
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "book", label: "Book a Court", href: "#book" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "visit", label: "Visit", href: "#visit" },
];

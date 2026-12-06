import type { Court, SessionDuration, TimeSlot } from "@/lib/types";

/**
 * ILLUSTRATIVE BOOKING DATA
 *
 * Nothing in this file reflects PickleHausTT's real court count, layout,
 * schedule or availability. Replace these values (or swap this module for an
 * API call) when the club confirms its real setup.
 */

export const courts: Court[] = [
  {
    id: "court-1",
    name: "Court 1",
    descriptor: "Sample court",
    surface: "#2466A0",
    surround: "#14283D",
    status: "illustrative",
  },
  {
    id: "court-2",
    name: "Court 2",
    descriptor: "Sample court",
    surface: "#F47735",
    surround: "#14283D",
    status: "illustrative",
  },
  {
    id: "court-3",
    name: "Court 3",
    descriptor: "Sample court",
    surface: "#3E86C4",
    surround: "#1C3956",
    status: "illustrative",
  },
];

const at = (hour: number, minute = 0) => hour * 60 + minute;

/**
 * Example start times. The 9:00 PM slot is included so the demo can show
 * how sessions are prevented from running past the advertised 10 PM close.
 */
export const timeSlots: TimeSlot[] = [
  { id: "0900", start: at(9) },
  { id: "1100", start: at(11) },
  { id: "1400", start: at(14) },
  { id: "1600", start: at(16) },
  { id: "1800", start: at(18) },
  { id: "2000", start: at(20) },
  { id: "2100", start: at(21) },
];

export const durations: SessionDuration[] = [
  { minutes: 60, label: "60 min" },
  { minutes: 90, label: "90 min" },
  { minutes: 120, label: "120 min" },
];

export const defaultDurationMinutes = 60;

/** How far ahead the demo calendar lets visitors browse. */
export const bookingWindowDays = 60;

/** Length of a simulated existing booking that marks a slot unavailable. */
export const simulatedBookingMinutes = 60;

/**
 * Share of slots shown as taken. Availability is generated deterministically
 * from the date and court, so it looks realistic and stays stable on re-render.
 */
export const simulatedOccupancy = 0.3;

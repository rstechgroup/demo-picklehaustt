import {
  bookingWindowDays,
  simulatedBookingMinutes,
  simulatedOccupancy,
  timeSlots,
} from "@/data/booking";
import { business } from "@/data/business";
import type {
  BookingSelection,
  BookingStatus,
  SlotState,
  TimeSlot,
} from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Dates. All dates are local calendar days encoded as YYYY-MM-DD.     */
/* ------------------------------------------------------------------ */

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function fromDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, days: number): string {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

export function lastBookableDate(todayKey: string): string {
  return addDays(todayKey, bookingWindowDays);
}

/** True when the day can be picked: not in the past, inside the window. */
export function isDateSelectable(key: string, todayKey: string): boolean {
  return key >= todayKey && key <= lastBookableDate(todayKey);
}

export interface MonthCell {
  key: string;
  day: number;
  inMonth: boolean;
}

/** A Monday-first grid of weeks covering the given month. */
export function monthGrid(year: number, month: number): MonthCell[][] {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7; // Monday = 0
  const start = new Date(year, month, 1 - offset);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weeks = Math.ceil((offset + daysInMonth) / 7);
  const grid: MonthCell[][] = [];
  for (let w = 0; w < weeks; w++) {
    const row: MonthCell[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(start);
      date.setDate(start.getDate() + w * 7 + d);
      row.push({
        key: toDateKey(date),
        day: date.getDate(),
        inMonth: date.getMonth() === month,
      });
    }
    grid.push(row);
  }
  return grid;
}

const longDate = new Intl.DateTimeFormat("en-TT", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const shortDate = new Intl.DateTimeFormat("en-TT", {
  weekday: "short",
  day: "numeric",
  month: "short",
});
const monthLabel = new Intl.DateTimeFormat("en-TT", {
  month: "long",
  year: "numeric",
});

export const formatLongDate = (key: string) => longDate.format(fromDateKey(key));
export const formatShortDate = (key: string) =>
  shortDate.format(fromDateKey(key));
export const formatMonth = (year: number, month: number) =>
  monthLabel.format(new Date(year, month, 1));

/* ------------------------------------------------------------------ */
/* Times                                                              */
/* ------------------------------------------------------------------ */

/** 840 → "2:00 PM" */
export function formatTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** 90 → "90 min", matching the duration picker labels. */
export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

export const endTime = (start: number, duration: number) => start + duration;

export const fitsBeforeClose = (start: number, duration: number) =>
  endTime(start, duration) <= business.hours.closeMinutes;

/* ------------------------------------------------------------------ */
/* Simulated availability                                             */
/* ------------------------------------------------------------------ */

/** Small deterministic string hash (FNV-1a) → [0, 1). */
function hashUnit(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) / 0xffffffff;
}

/** Slot start times that are already "booked" for a court on a day. */
export function bookedStarts(dateKey: string, courtId: string): Set<number> {
  const booked = new Set<number>();
  for (const slot of timeSlots) {
    if (hashUnit(`${dateKey}|${courtId}|${slot.id}`) < simulatedOccupancy) {
      booked.add(slot.start);
    }
  }
  // Always leave at least two open slots so every day is demonstrable.
  if (timeSlots.length - booked.size < 2) {
    for (const slot of timeSlots.slice(0, 2)) booked.delete(slot.start);
  }
  return booked;
}

export interface AvailabilityContext {
  dateKey: string | null;
  courtId: string | null;
  durationMinutes: number;
  /** Venue's current local date and minutes past midnight. */
  todayKey: string | null;
  nowMinutes: number;
}

/**
 * Work out whether each slot can start a session of the chosen duration.
 * Order of reasons matters: the most informative reason is reported.
 */
export function slotStates(ctx: AvailabilityContext): SlotState[] {
  const booked =
    ctx.dateKey && ctx.courtId
      ? bookedStarts(ctx.dateKey, ctx.courtId)
      : new Set<number>();
  const isToday = ctx.dateKey !== null && ctx.dateKey === ctx.todayKey;

  return timeSlots.map((slot) => {
    if (booked.has(slot.start)) {
      return { slot, available: false, reason: "booked" };
    }
    if (isToday && slot.start <= ctx.nowMinutes) {
      return { slot, available: false, reason: "passed" };
    }
    if (!fitsBeforeClose(slot.start, ctx.durationMinutes)) {
      return { slot, available: false, reason: "closing" };
    }
    if (overlapsBooking(slot, ctx.durationMinutes, booked)) {
      return { slot, available: false, reason: "overlap" };
    }
    return { slot, available: true };
  });
}

function overlapsBooking(
  slot: TimeSlot,
  duration: number,
  booked: Set<number>,
): boolean {
  const end = endTime(slot.start, duration);
  for (const start of booked) {
    const bookedEnd = start + simulatedBookingMinutes;
    if (slot.start < bookedEnd && start < end) return true;
  }
  return false;
}

export const slotReasonLabel: Record<NonNullable<SlotState["reason"]>, string> =
  {
    booked: "Taken",
    passed: "Passed",
    closing: "Past 10 PM",
    overlap: "Clashes",
  };

export const slotReasonDetail: Record<
  NonNullable<SlotState["reason"]>,
  string
> = {
  booked: "Already booked in this demo",
  passed: "This time has already passed today",
  closing: "Session would run past the advertised 10 PM close",
  overlap: "Session would run into the next booking",
};

/* ------------------------------------------------------------------ */
/* Selection                                                          */
/* ------------------------------------------------------------------ */

export function bookingStatus(selection: BookingSelection): BookingStatus {
  return selection.date && selection.courtId && selection.slotId
    ? "ready"
    : "incomplete";
}

export function slotById(id: string | null): TimeSlot | undefined {
  return id ? timeSlots.find((s) => s.id === id) : undefined;
}

/** Number of completed steps (date, court, time). Duration always has a value. */
export function completedSteps(selection: BookingSelection): number {
  return [selection.date, selection.courtId, selection.slotId].filter(Boolean)
    .length;
}

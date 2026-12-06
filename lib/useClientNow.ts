"use client";

import { useSyncExternalStore } from "react";

const venueClock = new Intl.DateTimeFormat("en-TT", {
  timeZone: "America/Port_of_Spain",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

function snapshot() {
  const { year, month, day, hour, minute } = Object.fromEntries(
    venueClock.formatToParts().map(({ type, value }) => [type, value]),
  );
  return `${year}-${month}-${day}|${Number(hour) * 60 + Number(minute)}`;
}

/**
 * The venue's local date and time, client-side only. Returns nulls during
 * server rendering so the booking calendar never hydrates with a stale "today".
 */
export function useClientNow(): { todayKey: string | null; nowMinutes: number } {
  const value = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!value) return { todayKey: null, nowMinutes: 0 };
  const [todayKey, minutes] = value.split("|");
  return { todayKey, nowMinutes: Number(minutes) };
}

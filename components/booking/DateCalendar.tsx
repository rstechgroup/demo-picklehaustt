"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  addDays,
  formatLongDate,
  formatMonth,
  fromDateKey,
  isDateSelectable,
  lastBookableDate,
  monthGrid,
} from "@/lib/booking";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo, selectSpring } from "@/lib/motion";

const weekdays = [
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
  ["Sun", "Sunday"],
] as const;

const monthIndex = (key: string) => {
  const d = fromDateKey(key);
  return d.getFullYear() * 12 + d.getMonth();
};

/**
 * Accessible month calendar.
 * Keyboard: arrows move by day/week, Home/End jump to week start/end,
 * PageUp/PageDown change month, Enter/Space select. Past dates and dates
 * beyond the demo booking window are disabled.
 */
export function DateCalendar({
  todayKey,
  selected,
  onSelect,
  labelledBy,
}: {
  todayKey: string;
  selected: string | null;
  onSelect: (key: string) => void;
  labelledBy: string;
}) {
  const lastKey = lastBookableDate(todayKey);
  const minMonth = monthIndex(todayKey);
  const maxMonth = monthIndex(lastKey);

  const [view, setView] = useState(() => monthIndex(selected ?? todayKey));
  const [focusKey, setFocusKey] = useState(selected ?? todayKey);
  const [direction, setDirection] = useState(1);
  const gridRef = useRef<HTMLTableElement>(null);
  const pendingFocus = useRef<string | null>(null);

  const year = Math.floor(view / 12);
  const month = view % 12;
  const weeks = monthGrid(year, month);

  const goToMonth = (next: number) => {
    const clamped = Math.min(Math.max(next, minMonth), maxMonth);
    if (clamped === view) return;
    setDirection(clamped > view ? 1 : -1);
    setView(clamped);
    // Keep the roving focus target inside the visible month.
    const first = new Date(Math.floor(clamped / 12), clamped % 12, 1);
    const firstKey = `${first.getFullYear()}-${String(first.getMonth() + 1).padStart(2, "0")}-01`;
    setFocusKey(firstKey < todayKey ? todayKey : firstKey);
  };

  const moveFocus = (key: string) => {
    let target = key;
    if (target < todayKey) target = todayKey;
    if (target > lastKey) target = lastKey;
    const targetMonth = monthIndex(target);
    if (targetMonth !== view) {
      setDirection(targetMonth > view ? 1 : -1);
      setView(targetMonth);
    }
    setFocusKey(target);
    pendingFocus.current = target;
  };

  // Move DOM focus once the (possibly new) month has rendered.
  useEffect(() => {
    if (!pendingFocus.current) return;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${pendingFocus.current}"]`)
      ?.focus({ preventScroll: true });
    pendingFocus.current = null;
  });

  const onKeyDown = (e: KeyboardEvent<HTMLTableElement>) => {
    const keyMoves: Record<string, () => string> = {
      ArrowLeft: () => addDays(focusKey, -1),
      ArrowRight: () => addDays(focusKey, 1),
      ArrowUp: () => addDays(focusKey, -7),
      ArrowDown: () => addDays(focusKey, 7),
      Home: () => addDays(focusKey, -((fromDateKey(focusKey).getDay() + 6) % 7)),
      End: () => addDays(focusKey, 6 - ((fromDateKey(focusKey).getDay() + 6) % 7)),
      PageUp: () => {
        const d = fromDateKey(focusKey);
        d.setMonth(d.getMonth() - 1);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      },
      PageDown: () => {
        const d = fromDateKey(focusKey);
        d.setMonth(d.getMonth() + 1);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      },
    };
    const move = keyMoves[e.key];
    if (move) {
      e.preventDefault();
      moveFocus(move());
    }
  };

  const monthLabelId = `${labelledBy}-month`;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="relative h-7 flex-1 overflow-hidden">
          <span id={monthLabelId} className="sr-only" aria-live="polite">
            {formatMonth(year, month)}
          </span>
          <AnimatePresence mode="popLayout" initial={false} custom={direction}>
            <motion.p
              key={view}
              aria-hidden
              className="text-navy absolute inset-0 text-base font-semibold"
              custom={direction}
              initial={{ y: direction * 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: direction * -20, opacity: 0 }}
              transition={{ duration: duration.short, ease: easeOutExpo }}
            >
              {formatMonth(year, month)}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => goToMonth(view - 1)}
            disabled={view <= minMonth}
            aria-label="Previous month"
            className="text-navy hover:bg-ice grid size-10 place-items-center rounded-full transition-colors disabled:opacity-25 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => goToMonth(view + 1)}
            disabled={view >= maxMonth}
            aria-label="Next month"
            className="text-navy hover:bg-ice grid size-10 place-items-center rounded-full transition-colors disabled:opacity-25 disabled:hover:bg-transparent"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <table
        ref={gridRef}
        role="grid"
        aria-labelledby={`${labelledBy} ${monthLabelId}`}
        onKeyDown={onKeyDown}
        className="w-full table-fixed border-separate border-spacing-y-1"
      >
        <thead>
          <tr>
            {weekdays.map(([short, long]) => (
              <th
                key={short}
                scope="col"
                abbr={long}
                className="text-navy/75 pb-1 text-center text-[0.7rem] font-semibold tracking-wider uppercase"
              >
                {short.slice(0, 2)}
              </th>
            ))}
          </tr>
        </thead>
        <motion.tbody
          key={view}
          initial={{ opacity: 0, x: direction * 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: duration.short, ease: easeOutExpo }}
        >
          {weeks.map((week) => (
            <tr key={week[0].key}>
              {week.map((cell) => {
                if (!cell.inMonth) {
                  return <td key={cell.key} aria-hidden />;
                }
                const selectable = isDateSelectable(cell.key, todayKey);
                const isSelected = cell.key === selected;
                const isToday = cell.key === todayKey;
                return (
                  <td key={cell.key} className="p-0 text-center">
                    <button
                      type="button"
                      data-date={cell.key}
                      tabIndex={cell.key === focusKey ? 0 : -1}
                      disabled={!selectable}
                      aria-pressed={isSelected}
                      aria-label={`${formatLongDate(cell.key)}${isToday ? ", today" : ""}${selectable ? "" : ", unavailable"}`}
                      onClick={() => {
                        setFocusKey(cell.key);
                        onSelect(cell.key);
                      }}
                      onFocus={() => setFocusKey(cell.key)}
                      className={cn(
                        "relative mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-full text-sm font-medium tabular-nums transition-colors duration-150",
                        selectable
                          ? "text-navy hover:bg-ice"
                          : "text-navy/25 cursor-not-allowed line-through decoration-navy/20",
                        isSelected && "text-paper hover:bg-transparent",
                      )}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="calendar-selected"
                          className="bg-navy absolute inset-0 rounded-full"
                          transition={selectSpring}
                        />
                      )}
                      <span className="relative">{cell.day}</span>
                      {isToday && (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full",
                            isSelected ? "bg-orange" : "bg-blue",
                          )}
                        />
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </motion.tbody>
      </table>
    </div>
  );
}

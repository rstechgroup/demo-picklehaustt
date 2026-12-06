"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { selectSpring } from "@/lib/motion";
import type { SessionDuration } from "@/lib/types";

/** Segmented control on a native radio group. */
export function DurationPicker({
  durations,
  selected,
  onSelect,
  isAllowed,
  labelledBy,
}: {
  durations: SessionDuration[];
  selected: number;
  onSelect: (minutes: number) => void;
  /** Returns a reason string when a duration can't be used with the chosen time. */
  isAllowed: (minutes: number) => true | string;
  labelledBy: string;
}) {
  return (
    <div className="max-w-lg">
      <div
        role="radiogroup"
        aria-labelledby={labelledBy}
        className="bg-paper ring-navy/10 grid grid-cols-3 gap-1 rounded-full p-1 ring-1"
      >
        {durations.map((d) => {
          const allowed = isAllowed(d.minutes);
          const enabled = allowed === true;
          const isSelected = d.minutes === selected;
          return (
            <label
              key={d.minutes}
              title={enabled ? undefined : allowed}
              className={cn(
                "relative flex min-h-11 items-center justify-center rounded-full px-2 text-sm font-semibold tabular-nums transition-colors duration-200",
                "has-[:focus-visible]:outline-orange has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
                isSelected
                  ? "text-paper"
                  : enabled
                    ? "text-navy hover:bg-ice cursor-pointer"
                    : "text-navy/30 cursor-not-allowed line-through",
              )}
            >
              <input
                type="radio"
                name="duration"
                value={d.minutes}
                checked={isSelected}
                disabled={!enabled}
                onChange={() => onSelect(d.minutes)}
                className="sr-only"
                aria-label={enabled ? d.label : `${d.label}, unavailable: ${allowed}`}
              />
              {isSelected && (
                <motion.span
                  layoutId="duration-selected"
                  className="bg-navy absolute inset-0 rounded-full"
                  transition={selectSpring}
                />
              )}
              <span className="relative">{d.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

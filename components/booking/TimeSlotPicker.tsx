"use client";

import { motion } from "motion/react";
import {
  endTime,
  formatTime,
  slotReasonDetail,
  slotReasonLabel,
} from "@/lib/booking";
import { cn } from "@/lib/cn";
import { selectSpring } from "@/lib/motion";
import type { SlotState } from "@/lib/types";

export function TimeSlotPicker({
  states,
  selected,
  onSelect,
  durationMinutes,
  ready,
  labelledBy,
  contextKey,
}: {
  states: SlotState[];
  selected: string | null;
  onSelect: (id: string) => void;
  durationMinutes: number;
  /** False until a date and court are chosen. */
  ready: boolean;
  labelledBy: string;
  /** Changes when date or court change, to replay the availability sweep. */
  contextKey: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      aria-disabled={!ready || undefined}
      className="grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 md:grid-cols-4 2xl:grid-cols-7"
    >
      {states.map(({ slot, available, reason }, i) => {
        const enabled = ready && available;
        const isSelected = enabled && slot.id === selected;
        const describedBy = `slot-${slot.id}-status`;
        return (
          <motion.label
            key={`${contextKey}-${slot.id}`}
            initial={ready ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.035, ease: "easeOut" }}
            whileTap={enabled ? { scale: 0.97 } : undefined}
            className={cn(
              "relative flex min-h-[4.25rem] flex-col justify-center overflow-hidden rounded-2xl px-4 py-3 ring-1 transition-[box-shadow,color,background-color] duration-200",
              "has-[:focus-visible]:outline-orange has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
              !ready && "bg-paper text-navy/35 ring-navy/8 cursor-not-allowed",
              ready &&
                !available &&
                "text-navy/40 ring-navy/8 cursor-not-allowed bg-[repeating-linear-gradient(135deg,rgb(20_40_61/0.04)_0_6px,transparent_6px_12px)]",
              enabled &&
                !isSelected &&
                "bg-paper text-navy ring-navy/12 hover:ring-blue cursor-pointer hover:shadow-[0_10px_24px_-16px_rgb(36_102_160/0.7)]",
              isSelected && "text-paper ring-navy cursor-pointer",
            )}
          >
            <input
              type="radio"
              name="slot"
              value={slot.id}
              checked={isSelected}
              disabled={!enabled}
              onChange={() => onSelect(slot.id)}
              aria-label={formatTime(slot.start)}
              className="sr-only"
              aria-describedby={describedBy}
            />
            {isSelected && (
              <motion.span
                layoutId="slot-selected"
                className="bg-navy absolute inset-0 rounded-2xl"
                transition={selectSpring}
              />
            )}
            <span className="relative flex items-baseline justify-between gap-2">
              <span
                className={cn(
                  "text-base font-semibold tabular-nums",
                  ready && !available && "line-through decoration-1",
                )}
              >
                {formatTime(slot.start)}
              </span>
              <span
                aria-hidden
                className={cn(
                  "size-2 rounded-full transition-colors duration-300",
                  !ready
                    ? "bg-navy/15"
                    : available
                      ? isSelected
                        ? "bg-orange"
                        : "bg-emerald-500"
                      : "bg-navy/20",
                )}
              />
            </span>
            <span
              id={describedBy}
              className={cn(
                "relative mt-0.5 text-xs",
                isSelected ? "text-ice/80" : "text-current opacity-75",
              )}
            >
              {!ready ? (
                "—"
              ) : available ? (
                <>
                  <span className="sr-only">Available, ends </span>
                  <span aria-hidden>to </span>
                  {formatTime(endTime(slot.start, durationMinutes))}
                </>
              ) : (
                <span title={reason ? slotReasonDetail[reason] : undefined}>
                  {reason ? slotReasonLabel[reason] : "Unavailable"}
                  <span className="sr-only">
                    {reason ? `: ${slotReasonDetail[reason]}` : ""}
                  </span>
                </span>
              )}
            </span>
          </motion.label>
        );
      })}
    </div>
  );
}

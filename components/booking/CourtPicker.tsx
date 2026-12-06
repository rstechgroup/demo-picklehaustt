"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { Court } from "@/lib/types";
import { cn } from "@/lib/cn";
import { selectSpring } from "@/lib/motion";
import { CourtGraphic } from "@/components/ui/CourtGraphic";

/** Court cards built on a native radio group, so arrow keys work for free. */
export function CourtPicker({
  courts,
  selected,
  onSelect,
  openCounts,
  labelledBy,
}: {
  courts: Court[];
  selected: string | null;
  onSelect: (id: string) => void;
  /** Open slots per court for the chosen date, when a date is chosen. */
  openCounts: Record<string, number> | null;
  labelledBy: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      className="grid grid-cols-1 gap-3 min-[480px]:max-md:grid-cols-3"
    >
      {courts.map((court) => {
        const isSelected = court.id === selected;
        const open = openCounts?.[court.id];
        return (
          <motion.label
            key={court.id}
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl p-2 pr-4 ring-1 transition-[box-shadow,background-color] duration-200 min-[480px]:max-md:flex-col min-[480px]:max-md:items-stretch min-[480px]:max-md:pr-2",
              "has-[:focus-visible]:outline-orange has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2",
              isSelected
                ? "bg-navy text-paper ring-navy shadow-[0_18px_40px_-20px_rgb(20_40_61/0.8)]"
                : "bg-paper text-navy ring-navy/10 hover:ring-navy/30",
            )}
          >
            <input
              type="radio"
              name="court"
              value={court.id}
              checked={isSelected}
              onChange={() => onSelect(court.id)}
              aria-label={`${court.name} (illustrative)`}
              className="sr-only"
              aria-describedby={`${court.id}-meta`}
            />
            <div className="relative aspect-[52/28] w-28 shrink-0 overflow-hidden rounded-xl min-[480px]:max-md:w-full xl:w-36">
              <CourtGraphic
                surface={court.surface}
                surround={court.surround}
                active={isSelected}
                className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-1 items-center justify-between gap-2 min-[480px]:max-md:px-2 min-[480px]:max-md:pb-1">
              <div>
                <p className="font-display text-lg leading-none">{court.name}</p>
                <p
                  id={`${court.id}-meta`}
                  className={cn(
                    "mt-1.5 text-xs",
                    isSelected ? "text-ice/75" : "text-navy/75",
                  )}
                >
                  {open === undefined
                    ? "Illustrative court"
                    : open === 0
                      ? "Fully booked"
                      : `${open} open slot${open === 1 ? "" : "s"}`}
                </p>
              </div>
              <span
                aria-hidden
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full ring-1 transition-colors",
                  isSelected ? "bg-orange ring-orange" : "ring-navy/25",
                )}
              >
                <AnimatePresence initial={false}>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={selectSpring}
                    >
                      <Check className="text-navy size-3.5" strokeWidth={3.5} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </div>
          </motion.label>
        );
      })}
    </div>
  );
}

"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { selectSpring } from "@/lib/motion";

export function StepCard({
  step,
  title,
  hint,
  done,
  headingId,
  children,
  className,
  aside,
}: {
  step: number;
  title: string;
  hint?: ReactNode;
  done: boolean;
  headingId: string;
  children: ReactNode;
  className?: string;
  aside?: ReactNode;
}) {
  return (
    <div
      role="group"
      aria-labelledby={headingId}
      className={cn(
        "rounded-[1.75rem] bg-white p-5 shadow-[0_1px_0_rgb(20_40_61/0.06),0_24px_48px_-32px_rgb(20_40_61/0.35)] ring-1 ring-navy/8 sm:p-6",
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "relative grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold tabular-nums transition-colors duration-300",
              done ? "bg-navy text-paper" : "bg-ice text-navy",
            )}
            aria-hidden
          >
            <AnimatePresence mode="wait" initial={false}>
              {done ? (
                <motion.span
                  key="done"
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={selectSpring}
                >
                  <Check className="text-orange size-4" strokeWidth={3} />
                </motion.span>
              ) : (
                <motion.span
                  key="num"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {String(step).padStart(2, "0")}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <div>
            <p className="eyebrow text-blue text-[0.65rem]">Step {step}</p>
            <h3
              id={headingId}
              className="font-display text-navy text-xl leading-tight"
            >
              {title}
            </h3>
          </div>
        </div>
        {aside}
      </div>
      {hint && <div className="text-navy/75 -mt-2 mb-4 text-sm">{hint}</div>}
      {children}
    </div>
  );
}

"use client";

import { Eye, Info, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo } from "@/lib/motion";
import type { BookingStatus } from "@/lib/types";

export interface SummaryRow {
  label: string;
  value: string | null;
  placeholder: string;
}

/** Live summary: every value change rolls in from below. */
export function BookingSummary({
  rows,
  status,
  completed,
  total,
  onPreview,
  onReset,
  notice,
  previewRef,
}: {
  rows: SummaryRow[];
  status: BookingStatus;
  completed: number;
  total: number;
  onPreview: () => void;
  onReset: () => void;
  notice: string | null;
  previewRef: Ref<HTMLButtonElement>;
}) {
  const ready = status === "ready";
  return (
    <div className="bg-navy text-paper court-grid relative overflow-hidden rounded-[1.75rem] p-6 shadow-[0_40px_80px_-40px_rgb(12_26_41/0.9)] sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-ice/60 text-[0.65rem]">Step 5</p>
          <h3
            id="summary-heading"
            className="font-display text-2xl leading-none"
          >
            Your session
          </h3>
        </div>
        <StatusPill ready={ready} completed={completed} total={total} />
      </div>

      {/* Progress */}
      <div
        className="bg-paper/10 mb-6 h-1 overflow-hidden rounded-full"
        role="progressbar"
        aria-label="Booking steps completed"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
      >
        <motion.div
          className="bg-orange h-full origin-left rounded-full"
          initial={false}
          animate={{ scaleX: completed / total }}
          transition={{ duration: duration.medium, ease: easeOutExpo }}
        />
      </div>

      <dl className="divide-paper/10 divide-y" aria-live="polite">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <dt className="text-ice/60 shrink-0 text-sm">{row.label}</dt>
            <dd className="relative min-w-0 overflow-hidden text-right">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={row.value ?? "empty"}
                  className={cn(
                    "block truncate",
                    row.value ? "text-paper font-semibold" : "text-ice/65 text-sm",
                  )}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: duration.short, ease: easeOutExpo }}
                >
                  {row.value ?? row.placeholder}
                </motion.span>
              </AnimatePresence>
            </dd>
          </div>
        ))}
      </dl>

      <AnimatePresence initial={false}>
        {notice && (
          <motion.p
            role="status"
            key={notice}
            className="bg-orange/15 text-paper mt-4 flex gap-2 rounded-xl px-3 py-2.5 text-sm"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 16 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: duration.short, ease: easeOutExpo }}
          >
            <Info className="text-orange mt-0.5 size-4 shrink-0" aria-hidden />
            {notice}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-col gap-3">
        <motion.button
          ref={previewRef}
          type="button"
          onClick={onPreview}
          disabled={!ready}
          aria-describedby="preview-help"
          className={cn(
            "inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full px-6 text-base font-semibold transition-colors duration-200",
            ready
              ? "bg-orange text-navy hover:bg-[#ff8a4c]"
              : "bg-paper/10 text-ice/45 cursor-not-allowed",
          )}
          animate={ready ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <Eye className="size-5" aria-hidden />
          Preview Booking
        </motion.button>
        <p id="preview-help" className="text-ice/65 text-center text-xs">
          {ready
            ? "Opens a preview. Nothing is reserved or sent."
            : "Choose a date, court and time to preview."}
        </p>
        {completed > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-ice/70 hover:text-paper mx-auto inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-semibold tracking-wide"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            Start over
          </button>
        )}
      </div>
    </div>
  );
}

function StatusPill({
  ready,
  completed,
  total,
}: {
  ready: boolean;
  completed: number;
  total: number;
}): ReactNode {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={ready ? "ready" : "progress"}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: duration.micro }}
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold",
          ready ? "bg-ball text-navy" : "bg-paper/10 text-ice/80",
        )}
      >
        <span
          className={cn(
            "size-1.5 rounded-full",
            ready ? "bg-navy" : "bg-ice/50",
          )}
          aria-hidden
        />
        {ready ? "Ready to preview" : `${completed} of ${total} chosen`}
      </motion.span>
    </AnimatePresence>
  );
}

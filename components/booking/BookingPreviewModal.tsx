"use client";

import { PencilLine, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { business } from "@/data/business";
import { duration, easeOutExpo } from "@/lib/motion";
import type { Court } from "@/lib/types";
import { CourtGraphic } from "@/components/ui/CourtGraphic";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export interface PreviewDetails {
  date: string;
  court: Court;
  start: string;
  end: string;
  duration: string;
}

export function BookingPreviewModal({
  open,
  details,
  onClose,
  onEdit,
}: {
  open: boolean;
  details: PreviewDetails | null;
  onClose: () => void;
  onEdit: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && details && (
        <motion.div
          key="booking-preview"
          className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: duration.medium }}
        >
          <motion.div
            aria-hidden
            className="bg-navy-deep/70 absolute inset-0 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.short }}
            onClick={onClose}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            aria-describedby="preview-notice"
            className="bg-paper relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-lg flex-col overflow-hidden rounded-[2rem] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.6)]"
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.97 }}
            transition={{ duration: duration.medium, ease: easeOutExpo }}
          >
            {/* Header with court graphic */}
            <div className="relative h-36 shrink-0 overflow-hidden sm:h-44">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: easeOutExpo }}
              >
                <CourtGraphic
                  surface={details.court.surface}
                  surround={details.court.surround}
                  active
                  className="size-full"
                />
              </motion.div>
              <div className="from-navy/70 absolute inset-0 bg-gradient-to-t to-transparent" />
              <span className="bg-paper text-navy absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.68rem] font-bold tracking-[0.14em] uppercase">
                <span className="bg-orange size-1.5 rounded-full" aria-hidden />
                Interactive booking demo
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking preview"
                className="bg-navy/60 text-paper hover:bg-navy absolute top-3 right-3 grid size-11 place-items-center rounded-full backdrop-blur transition-colors"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            <div className="overflow-y-auto px-6 pt-6 pb-6 sm:px-8">
              <motion.h2
                id="preview-title"
                tabIndex={-1}
                data-autofocus
                className="font-display text-navy text-[clamp(1.6rem,6vw,2.1rem)] leading-[0.95] outline-none"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: duration.medium, ease: easeOutExpo }}
              >
                Your Booking Preview Is Ready
              </motion.h2>
              <p className="text-navy/70 mt-2 text-sm">
                Here’s how your session details could be presented on a
                finished website.
              </p>

              <motion.dl
                className="border-navy/12 mt-6 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-dashed p-5"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.05, delayChildren: 0.18 } },
                }}
              >
                {[
                  ["Date", details.date, "col-span-2"],
                  ["Court", `${details.court.name} (sample)`, ""],
                  ["Duration", details.duration, ""],
                  ["Starts", details.start, ""],
                  ["Ends", details.end, ""],
                ].map(([label, value, span]) => (
                  <motion.div
                    key={label}
                    className={span}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: duration.short, ease: easeOutExpo }}
                  >
                    <dt className="eyebrow text-navy/75 text-[0.62rem]">{label}</dt>
                    <dd className="text-navy mt-1 font-semibold">{value}</dd>
                  </motion.div>
                ))}
                <div className="col-span-2">
                  <dt className="eyebrow text-navy/75 text-[0.62rem]">Status</dt>
                  <dd className="text-blue mt-1 font-semibold">
                    Preview only — not reserved
                  </dd>
                </div>
              </motion.dl>

              <div
                id="preview-notice"
                className="bg-ice/70 text-navy mt-5 flex gap-3 rounded-2xl p-4 text-sm leading-relaxed"
              >
                <ShieldCheck className="text-blue mt-0.5 size-5 shrink-0" aria-hidden />
                <p>
                  <strong className="font-semibold">This is a website demonstration.</strong>{" "}
                  No court has been reserved, no booking request has been sent
                  and no payment is taken. Courts, times and availability are
                  illustrative and do not reflect {business.name}’s real
                  schedule.
                </p>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-navy ring-navy/20 hover:ring-navy min-h-12 flex-1 rounded-full px-5 text-sm font-semibold ring-1 transition-shadow ring-inset"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={onEdit}
                  className="bg-navy text-paper hover:bg-navy-soft inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors"
                >
                  <PencilLine className="size-4" aria-hidden />
                  Edit selection
                </button>
              </div>
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-navy/70 hover:text-navy mt-5 flex items-center justify-center gap-2 text-xs font-semibold"
              >
                <InstagramIcon className="size-4" />
                Follow {business.instagram.handle} for opening news
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

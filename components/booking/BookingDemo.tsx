"use client";

import { Clock, Eye } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useInView } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  courts,
  defaultDurationMinutes,
  durations,
} from "@/data/booking";
import { business } from "@/data/business";
import {
  bookingStatus,
  completedSteps,
  endTime,
  fitsBeforeClose,
  formatDuration,
  formatLongDate,
  formatShortDate,
  formatTime,
  slotById,
  slotStates,
} from "@/lib/booking";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo } from "@/lib/motion";
import type { BookingSelection } from "@/lib/types";
import { useClientNow } from "@/lib/useClientNow";
import { BookingPreviewModal, type PreviewDetails } from "./BookingPreviewModal";
import { BookingSummary, type SummaryRow } from "./BookingSummary";
import { CourtPicker } from "./CourtPicker";
import { DateCalendar } from "./DateCalendar";
import { DurationPicker } from "./DurationPicker";
import { StepCard } from "./StepCard";
import { TimeSlotPicker } from "./TimeSlotPicker";

const initialSelection: BookingSelection = {
  date: null,
  courtId: null,
  slotId: null,
  durationMinutes: defaultDurationMinutes,
};

export function BookingDemo() {
  const { todayKey, nowMinutes } = useClientNow();
  const [selection, setSelection] = useState(initialSelection);
  const [notice, setNotice] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [calendarKey, setCalendarKey] = useState(0);
  const previewButtonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "-35% 0px -35% 0px" });

  const availabilityFor = useCallback(
    (s: BookingSelection) =>
      slotStates({
        dateKey: s.date,
        courtId: s.courtId,
        durationMinutes: s.durationMinutes,
        todayKey,
        nowMinutes,
      }),
    [todayKey, nowMinutes],
  );

  /**
   * Apply a change. If the chosen time no longer works (taken on the new
   * court, past closing for a longer session, etc.), drop it and say why.
   */
  const update = (patch: Partial<BookingSelection>) => {
    const next = { ...selection, ...patch };
    if (next.slotId) {
      const state = availabilityFor(next).find((s) => s.slot.id === next.slotId);
      if (!state?.available) {
        const time = formatTime(slotById(next.slotId)!.start);
        setNotice(
          `${time} isn’t available for that choice, so it’s been cleared. Pick another time.`,
        );
        next.slotId = null;
      } else {
        setNotice(null);
      }
    } else {
      setNotice(null);
    }
    setSelection(next);
  };

  const states = useMemo(
    () => availabilityFor(selection),
    [availabilityFor, selection],
  );

  const openCounts = useMemo(() => {
    if (!selection.date) return null;
    return Object.fromEntries(
      courts.map((c) => [
        c.id,
        availabilityFor({ ...selection, courtId: c.id }).filter((s) => s.available)
          .length,
      ]),
    );
  }, [availabilityFor, selection]);

  const court = courts.find((c) => c.id === selection.courtId) ?? null;
  const slot = slotById(selection.slotId);
  const status = bookingStatus(selection);
  const completed = completedSteps(selection);
  const slotsReady = Boolean(selection.date && selection.courtId);
  const openSlots = states.filter((s) => s.available).length;

  const rows: SummaryRow[] = [
    {
      label: "Date",
      value: selection.date ? formatShortDate(selection.date) : null,
      placeholder: "Choose a date",
    },
    {
      label: "Court",
      value: court ? `${court.name} · sample` : null,
      placeholder: "Choose a court",
    },
    {
      label: "Start",
      value: slot ? formatTime(slot.start) : null,
      placeholder: "Choose a time",
    },
    {
      label: "End",
      value: slot ? formatTime(endTime(slot.start, selection.durationMinutes)) : null,
      placeholder: "—",
    },
    {
      label: "Duration",
      value: formatDuration(selection.durationMinutes),
      placeholder: "—",
    },
    {
      label: "Status",
      value: status === "ready" ? "Preview only · not reserved" : "Selecting",
      placeholder: "—",
    },
  ];

  const details: PreviewDetails | null =
    selection.date && court && slot
      ? {
          date: formatLongDate(selection.date),
          court,
          start: formatTime(slot.start),
          end: formatTime(endTime(slot.start, selection.durationMinutes)),
          duration: formatDuration(selection.durationMinutes),
        }
      : null;

  const closePreview = useCallback(() => {
    setPreviewOpen(false);
    previewButtonRef.current?.focus({ preventScroll: true });
  }, []);

  const editSelection = () => {
    setPreviewOpen(false);
    document
      .getElementById("booking-steps")
      ?.scrollIntoView({ block: "start" });
    document
      .querySelector<HTMLButtonElement>('#booking-steps [data-date][tabindex="0"]')
      ?.focus({ preventScroll: true });
  };

  const reset = () => {
    setSelection(initialSelection);
    setNotice(null);
    setCalendarKey((k) => k + 1);
  };

  const durationAllowed = (minutes: number): true | string => {
    if (!slot) return true;
    if (!fitsBeforeClose(slot.start, minutes)) {
      return `Would end after the advertised ${formatTime(business.hours.closeMinutes)} close`;
    }
    const ok = availabilityFor({ ...selection, durationMinutes: minutes }).find(
      (s) => s.slot.id === slot.id,
    )?.available;
    return ok ? true : "Would run into the next booking";
  };

  return (
    <div ref={rootRef}>
      <LayoutGroup id="booking">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div
            id="booking-steps"
            className="grid scroll-mt-24 gap-5 md:grid-cols-2 lg:col-span-8 lg:gap-6"
          >
            <StepCard
              step={1}
              title="Select a date"
              headingId="step-date"
              done={Boolean(selection.date)}
              hint="Today onwards, up to 60 days ahead."
            >
              {todayKey ? (
                <DateCalendar
                  key={calendarKey}
                  todayKey={todayKey}
                  selected={selection.date}
                  onSelect={(date) => update({ date })}
                  labelledBy="step-date"
                />
              ) : (
                <CalendarSkeleton />
              )}
            </StepCard>

            <StepCard
              step={2}
              title="Choose a court"
              headingId="step-court"
              done={Boolean(selection.courtId)}
              hint={
                <>
                  Three sample courts for this demo.{" "}
                  <span className="text-navy/75">
                    The real court count is still to be confirmed.
                  </span>
                </>
              }
            >
              <CourtPicker
                courts={courts}
                selected={selection.courtId}
                onSelect={(courtId) => update({ courtId })}
                openCounts={openCounts}
                labelledBy="step-court"
              />
            </StepCard>

            <StepCard
              step={3}
              title="Choose a time"
              headingId="step-time"
              done={Boolean(selection.slotId)}
              className="md:col-span-2"
              aside={
                slotsReady ? (
                  <span className="text-navy/75 mt-1 shrink-0 text-xs font-medium tabular-nums">
                    {openSlots} open
                  </span>
                ) : null
              }
              hint={
                slotsReady ? (
                  <Legend />
                ) : (
                  "Pick a date and a court to see example availability."
                )
              }
            >
              <TimeSlotPicker
                states={states}
                selected={selection.slotId}
                onSelect={(slotId) => update({ slotId })}
                durationMinutes={selection.durationMinutes}
                ready={slotsReady}
                labelledBy="step-time"
                contextKey={`${selection.date}-${selection.courtId}`}
              />
            </StepCard>

            <StepCard
              step={4}
              title="Session length"
              headingId="step-duration"
              className="md:col-span-2"
              done={Boolean(selection.slotId)}
              hint={
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden />
                  Sessions must finish by the advertised{" "}
                  {formatTime(business.hours.closeMinutes)} close.
                </span>
              }
            >
              <DurationPicker
                durations={durations}
                selected={selection.durationMinutes}
                onSelect={(durationMinutes) => update({ durationMinutes })}
                isAllowed={durationAllowed}
                labelledBy="step-duration"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={`${slot?.id}-${selection.durationMinutes}`}
                  className="text-navy/70 mt-4 text-sm"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: duration.micro }}
                >
                  {slot ? (
                    <>
                      <span className="text-navy font-semibold tabular-nums">
                        {formatTime(slot.start)} –{" "}
                        {formatTime(endTime(slot.start, selection.durationMinutes))}
                      </span>{" "}
                      on court.
                    </>
                  ) : (
                    "Durations are illustrative. Choose a time to see your end time."
                  )}
                </motion.p>
              </AnimatePresence>
            </StepCard>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <BookingSummary
                rows={rows}
                status={status}
                completed={completed}
                total={3}
                notice={notice}
                onPreview={() => setPreviewOpen(true)}
                onReset={reset}
                previewRef={previewButtonRef}
              />
            </div>
          </div>
        </div>
      </LayoutGroup>

      <MobileBookingBar
        visible={inView && !previewOpen}
        ready={status === "ready"}
        completed={completed}
        summary={
          details ? `${formatShortDate(selection.date!)} · ${details.start}` : null
        }
        onPreview={() => setPreviewOpen(true)}
      />

      <BookingPreviewModal
        open={previewOpen}
        details={details}
        onClose={closePreview}
        onEdit={editSelection}
      />
    </div>
  );
}

function Legend() {
  const items = [
    ["bg-emerald-500", "Available"],
    ["bg-orange", "Selected"],
    ["bg-navy/20", "Unavailable"],
  ] as const;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {items.map(([dot, label]) => (
        <li key={label} className="inline-flex items-center gap-1.5">
          <span className={cn("size-2 rounded-full", dot)} aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}

function CalendarSkeleton() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="bg-ice mb-4 h-6 w-36 rounded-full" />
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }, (_, i) => (
          <div key={i} className="bg-ice/70 aspect-square rounded-full" />
        ))}
      </div>
    </div>
  );
}

/** Compact sticky bar so the preview is always one tap away on phones. */
function MobileBookingBar({
  visible,
  ready,
  completed,
  summary,
  onPreview,
}: {
  visible: boolean;
  ready: boolean;
  completed: number;
  summary: string | null;
  onPreview: () => void;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-booking-bar"
          className="bg-navy/95 text-paper fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur lg:hidden"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: duration.medium, ease: easeOutExpo }}
        >
          <p className="min-w-0 truncate text-sm">
            {summary ?? (
              <span className="text-ice/75">{completed} of 3 steps chosen</span>
            )}
          </p>
          <button
            type="button"
            onClick={onPreview}
            disabled={!ready}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
              ready ? "bg-orange text-navy" : "bg-paper/10 text-ice/45",
            )}
          >
            <Eye className="size-4" aria-hidden />
            Preview
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

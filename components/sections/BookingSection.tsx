import { CalendarDays, MousePointerClick, Eye } from "lucide-react";
import { BookingDemo } from "@/components/booking/BookingDemo";
import { DemoTag } from "@/components/ui/Buttons";
import { MaskedHeading, Reveal } from "@/components/ui/Reveal";

const howItWorks = [
  { icon: CalendarDays, text: "Pick a day" },
  { icon: MousePointerClick, text: "Choose court, time and length" },
  { icon: Eye, text: "Preview the booking" },
];

export function BookingSection() {
  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="bg-ice/60 relative overflow-hidden py-20 sm:py-28"
    >
      {/* Oversized court-line motif */}
      <div
        aria-hidden
        className="border-navy/6 pointer-events-none absolute -top-40 -right-40 size-[38rem] rounded-full border-[1.5rem]"
      />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <DemoTag className="mb-6">Interactive Booking Demo</DemoTag>
            </Reveal>
            <MaskedHeading
              id="book-heading"
              lines={["Book your court.", "Own your game."]}
              className="font-display text-navy text-[clamp(2.6rem,7.2vw,6rem)] leading-[0.9]"
            />
          </div>
          <Reveal className="lg:col-span-4" delay={0.15}>
            <p className="text-navy/75 text-lg leading-relaxed">
              Choose your preferred court, pick a time and see how simple
              booking your next game could be.
            </p>
            <ol className="text-navy mt-6 flex flex-wrap gap-2 text-sm font-medium">
              {howItWorks.map(({ icon: Icon, text }, i) => (
                <li
                  key={text}
                  className="ring-navy/10 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1"
                >
                  <span className="text-blue text-xs font-bold tabular-nums">
                    {i + 1}
                  </span>
                  <Icon className="text-navy/60 size-4" aria-hidden />
                  {text}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Opacity-only reveal: a transform here would trap the fixed modal. */}
        <Reveal y={0}>
          <BookingDemo />
        </Reveal>

        <p className="text-navy/75 mt-8 max-w-3xl text-xs leading-relaxed">
          Demo content: courts, time slots, durations and availability are
          illustrative and generated for this concept. They don’t reflect
          PickleHausTT’s real courts, schedule or opening status. No booking
          requests are sent and no payment details are collected.
        </p>
      </div>
    </section>
  );
}

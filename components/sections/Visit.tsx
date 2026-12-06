"use client";

import { Clock, MapPin, Navigation } from "lucide-react";
import { motion } from "motion/react";
import { business } from "@/data/business";
import { easeInOut, easeOutExpo } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/Buttons";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { MaskedHeading, Reveal } from "@/components/ui/Reveal";

export function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-orange text-navy relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-5">Visit PickleHaus</p>
          </Reveal>
          <MaskedHeading
            id="visit-heading"
            lines={["Find your way", "to the Haus."]}
            accentClassName="text-paper"
            className="font-display text-[clamp(2.7rem,7.6vw,6.5rem)] leading-[0.88]"
          />

          <Reveal delay={0.1}>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="border-navy/25 border-t pt-4">
                <dt className="eyebrow flex items-center gap-2 text-[0.65rem]">
                  <MapPin className="size-4" aria-hidden />
                  Location
                </dt>
                <dd className="mt-2 text-xl font-semibold">
                  {business.location.area},
                  <br />
                  {business.location.country}
                </dd>
              </div>
              <div className="border-navy/25 border-t pt-4">
                <dt className="eyebrow flex items-center gap-2 text-[0.65rem]">
                  <Clock className="size-4" aria-hidden />
                  Advertised hours
                </dt>
                <dd className="mt-2 text-xl font-semibold">
                  {business.hours.label}
                </dd>
              <dd className="text-navy mt-1 text-sm">
                  As advertised on Instagram. Check there before you visit.
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.18} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={business.location.wazeUrl} external variant="solid-dark">
              <Navigation className="size-4" aria-hidden />
              Get Directions
              <span className="sr-only">(opens Waze in a new tab)</span>
            </ButtonLink>
            <ButtonLink href={business.instagram.url} external variant="ghost-dark">
              <InstagramIcon className="size-4" />
              Follow on Instagram
              <span className="sr-only">(opens in a new tab)</span>
            </ButtonLink>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <LocationGraphic />
        </div>
      </div>
    </section>
  );
}

/**
 * Not a map: no street address or coordinates have been verified, so this
 * is an abstract court-line "you are here" graphic. Directions go to Waze.
 */
function LocationGraphic() {
  return (
    <a
      href={business.location.wazeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-navy text-paper relative block aspect-square overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgb(12_26_41/0.9)]"
    >
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden>
        {[160, 120, 80].map((r, i) => (
          <motion.circle
            key={r}
            cx={200}
            cy={200}
            r={r}
            fill="none"
            stroke="rgb(247 247 242 / 0.14)"
            strokeWidth={1.5}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: easeInOut, delay: i * 0.15 }}
          />
        ))}
        <motion.path
          d="M40 200 H360 M200 40 V360"
          stroke="rgb(247 247 242 / 0.2)"
          strokeWidth={1.5}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easeInOut, delay: 0.4 }}
        />
        <motion.rect
          x={140}
          y={170}
          width={120}
          height={60}
          rx={4}
          fill="#2466A0"
          stroke="#F7F7F2"
          strokeWidth={2}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{ transformOrigin: "200px 200px" }}
          transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.8 }}
        />
        <line x1={200} y1={170} x2={200} y2={230} stroke="#F7F7F2" strokeWidth={2} />
      </svg>

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(100%+1.9rem)]"
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 300, damping: 18, delay: 1.1 }}
      >
        <span className="bg-orange text-navy grid size-14 place-items-center rounded-full rounded-br-none rotate-45 shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
          <MapPin className="size-6 -rotate-45" aria-hidden />
        </span>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
        <div>
          <p className="font-display text-2xl leading-none">Chaguanas</p>
          <p className="text-ice/70 mt-1 text-sm">Trinidad and Tobago</p>
        </div>
        <span className="bg-paper text-navy inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-transform duration-300 group-hover:-translate-y-0.5">
          <Navigation className="size-4" aria-hidden />
          Waze
        </span>
      </div>
      <p className="text-ice/70 absolute top-5 left-6 text-[0.65rem] font-semibold tracking-[0.18em] uppercase">
        Not to scale · Directions via Waze
        <span className="sr-only"> (opens in a new tab)</span>
      </p>
    </a>
  );
}

"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { business } from "@/data/business";
import { images } from "@/data/images";
import { duration, easeInOut, easeOutExpo } from "@/lib/motion";
import { MaskedHeading } from "@/components/ui/Reveal";
import { buttonClasses } from "@/components/ui/Buttons";

const hero = images.heroIndoorRally;

/*
 * Entrance choreography (seconds):
 *   0.00  image wipes up into view
 *   0.35  headline lines rise from their masks
 *   0.75  supporting copy
 *   0.90  CTAs
 *   1.00  court lines draw the frame, ball drops into the corner
 * Everything is interactive immediately; nothing blocks input.
 */
const T = { image: 0, headline: 0.35, copy: 0.75, ctas: 0.9, lines: 1.0 };

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-heading"
      className="bg-navy text-paper relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Photo: full-bleed on small screens, editorial right panel on large */}
      <motion.div
        className="absolute inset-0 -z-10 lg:left-auto lg:w-[48%]"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.1, ease: easeInOut, delay: T.image }}
      >
        <motion.div
          className="absolute inset-0"
          style={{ y: imageY }}
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 1.8, ease: easeOutExpo, delay: T.image }}
        >
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            placeholder="blur"
            preload
            quality={80}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover object-[60%_35%]"
          />
        </motion.div>
        {/* Legibility scrims */}
        <div className="from-navy via-navy/75 to-navy/20 absolute inset-0 bg-gradient-to-t lg:hidden" />
        <div className="from-navy/80 absolute inset-0 hidden bg-gradient-to-r via-transparent to-transparent lg:block" />
        <div className="from-navy/60 absolute inset-x-0 top-0 h-32 bg-gradient-to-b to-transparent" />
        <p className="text-paper/70 absolute right-4 bottom-4 hidden max-w-[16rem] text-right text-[0.68rem] leading-snug lg:block">
          Illustrative photo — not the PickleHaus facility. By{" "}
          <a
            href={hero.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-paper underline underline-offset-2"
          >
            {hero.photographer}
          </a>{" "}
          on Unsplash.
        </p>
      </motion.div>

      <CourtLines />

      <motion.div
        style={{ y: contentY }}
        className="relative mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pt-28 pb-10 sm:px-8 lg:justify-center lg:pt-32 lg:pb-16"
      >
        <motion.p
          className="eyebrow text-ice/80 mb-6 flex items-center gap-3"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: duration.medium, ease: easeOutExpo, delay: 0.2 }}
        >
          <span className="bg-orange h-px w-10" aria-hidden />
          Indoor pickleball · {business.location.area}, Trinidad
        </motion.p>

        <MaskedHeading
          as="h1"
          id="hero-heading"
          animateOnMount
          delay={T.headline}
          stagger={0.1}
          lines={["Your court", "awaits."]}
          className="font-display text-[clamp(3.6rem,13.5vw,11.5rem)] leading-[0.86]"
        />

        <motion.p
          className="text-ice/90 mt-7 max-w-[34rem] text-lg leading-relaxed sm:text-xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.long, ease: easeOutExpo, delay: T.copy }}
        >
          <strong className="text-paper font-semibold">
            {business.tagline}
          </strong>{" "}
          Discover a new kind of indoor pickleball experience in Chaguanas,
          Trinidad.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.long, ease: easeOutExpo, delay: T.ctas }}
        >
          <a href="#book" className={buttonClasses("primary", "px-7")}>
            Explore Court Booking
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5"
              aria-hidden
            />
          </a>
          <a href="#experience" className={buttonClasses("ghost-light", "px-7")}>
            Discover PickleHaus
          </a>
        </motion.div>

        <motion.dl
          className="border-paper/15 text-ice/75 mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-4 border-t pt-6 text-sm sm:grid-cols-3 lg:mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.long, delay: T.lines + 0.2 }}
        >
          <div>
            <dt className="eyebrow text-ice/50 mb-1 text-[0.65rem]">Where</dt>
            <dd className="text-paper">Chaguanas, T&amp;T</dd>
          </div>
          <div>
            <dt className="eyebrow text-ice/50 mb-1 text-[0.65rem]">
              Advertised hours
            </dt>
            <dd className="text-paper">{business.hours.label}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="eyebrow text-ice/50 mb-1 text-[0.65rem]">Status</dt>
            <dd className="text-paper">Coming to life</dd>
          </div>
        </motion.dl>
      </motion.div>

      <motion.a
        href="#book"
        aria-label="Scroll to court booking"
        className="text-ice/70 hover:text-paper absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold tracking-[0.2em] uppercase lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: T.lines + 0.5, duration: duration.medium }}
      >
        Scroll
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: 2, ease: "easeInOut", delay: 2.2 }}
        >
          <ArrowDown className="size-4" aria-hidden />
        </motion.span>
      </motion.a>

      <p className="text-paper/60 relative px-5 pb-4 text-[0.65rem] sm:px-8 lg:hidden">
        Illustrative photo by {hero.photographer} on Unsplash — not the
        PickleHaus facility.
      </p>
    </section>
  );
}

/**
 * Signature accent: thin court markings draw themselves around the hero,
 * like a baseline and sideline being chalked, then the net line drops
 * at the photo edge and a ball lands in the corner.
 */
function CourtLines() {
  const draw = (delay: number, d = 1.1) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: { duration: d, ease: easeInOut, delay },
      opacity: { duration: 0.01, delay },
    },
  });

  return (
    <div aria-hidden className="pointer-events-none absolute inset-3 sm:inset-5">
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Outer court boundary */}
        <motion.path
          d="M0 0 H100 V100 H0 Z"
          fill="none"
          stroke="rgb(247 247 242 / 0.22)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          {...draw(T.lines, 1.4)}
        />
        {/* Net line, aligned with the photo's left edge on large screens */}
        <motion.path
          className="hidden lg:block"
          d="M52.2 0 V100"
          fill="none"
          stroke="rgb(247 247 242 / 0.35)"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          {...draw(T.lines + 0.35, 0.9)}
        />
        {/* Kitchen line accent in court orange */}
        <motion.path
          d="M0 72 H18"
          fill="none"
          stroke="#F47735"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          {...draw(T.lines + 0.6, 0.7)}
        />
      </svg>
      <motion.span
        className="bg-ball absolute top-0 right-0 size-3 translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_6px_rgb(215_242_91/0.15)]"
        initial={{ scale: 0, y: -40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ ...{ type: "spring", stiffness: 380, damping: 18 }, delay: T.lines + 1.1 }}
      />
    </div>
  );
}

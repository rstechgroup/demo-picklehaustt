"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { duration, easeOutExpo } from "@/lib/motion";

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p";
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: duration.long, ease: easeOutExpo, delay }}
    >
      {children}
    </Component>
  );
}

/**
 * Display headline whose lines slide up from behind a mask.
 * Pass each visual line as an array entry.
 */
export function MaskedHeading({
  lines,
  className,
  lineClassName,
  as = "h2",
  animateOnMount = false,
  delay = 0,
  stagger = 0.09,
  id,
  accentClassName = "text-orange",
}: {
  /** One entry per visual line. A trailing full stop is set in the accent colour. */
  lines: string[];
  accentClassName?: string;
  id?: string;
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2";
  animateOnMount?: boolean;
  delay?: number;
  stagger?: number;
}) {
  const Tag = motion[as];
  // The heading itself is observed (its lines start clipped out of view, so
  // they can't be observed directly); lines follow via variants.
  const trigger = animateOnMount
    ? { animate: "show" }
    : {
        whileInView: "show",
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };
  return (
    <Tag id={id} className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          {/* Keeps words separate in the accessible name ("Your court awaits") */}
          {i > 0 && <span className="sr-only"> </span>}
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{
              duration: duration.long,
              ease: easeOutExpo,
              delay: delay + i * stagger,
            }}
          >
            {line.endsWith(".") ? (
              <>
                {line.slice(0, -1)}
                <span className={accentClassName}>.</span>
              </>
            ) : (
              line
            )}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

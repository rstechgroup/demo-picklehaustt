"use client";

import { motion } from "motion/react";
import { duration, easeOutExpo } from "@/lib/motion";

/**
 * A top-down pickleball court drawn to regulation proportions
 * (20 ft × 44 ft, with 7 ft non-volley "kitchen" zones either side of the net).
 * Rotated to landscape so it sits well inside cards.
 */
export function CourtGraphic({
  surface,
  surround,
  active = false,
  className,
}: {
  surface: string;
  surround: string;
  active?: boolean;
  className?: string;
}) {
  // Landscape: x runs along the 44ft length, y across the 20ft width.
  const W = 44;
  const H = 20;
  const pad = 4;
  const line = {
    stroke: "#F7F7F2",
    strokeWidth: 0.4,
    fill: "none",
  };

  return (
    <svg
      viewBox={`${-pad} ${-pad} ${W + pad * 2} ${H + pad * 2}`}
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <rect
        x={-pad}
        y={-pad}
        width={W + pad * 2}
        height={H + pad * 2}
        fill={surround}
      />
      <rect x={0} y={0} width={W} height={H} fill={surface} />
      {/* Kitchen zones get a subtle tint */}
      <rect x={15} y={0} width={14} height={H} fill="#000" opacity={0.12} />
      <g>
        <rect x={0} y={0} width={W} height={H} {...line} />
        <line x1={15} y1={0} x2={15} y2={H} {...line} />
        <line x1={29} y1={0} x2={29} y2={H} {...line} />
        <line x1={0} y1={H / 2} x2={15} y2={H / 2} {...line} />
        <line x1={29} y1={H / 2} x2={W} y2={H / 2} {...line} />
      </g>
      {/* Net */}
      <line
        x1={22}
        y1={-1.2}
        x2={22}
        y2={H + 1.2}
        stroke="#0c1a29"
        strokeWidth={0.9}
      />
      <line
        x1={22}
        y1={-1.2}
        x2={22}
        y2={H + 1.2}
        stroke="#F7F7F2"
        strokeWidth={0.25}
        strokeDasharray="0.6 0.6"
      />
      {/* Ball: travels to a new spot when the court becomes active */}
      <motion.circle
        r={0.95}
        fill="#D7F25B"
        initial={false}
        animate={active ? { cx: 34.5, cy: 6 } : { cx: 9, cy: 14 }}
        transition={{ duration: duration.medium, ease: easeOutExpo }}
      />
    </svg>
  );
}

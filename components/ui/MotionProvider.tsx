"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Respect the visitor's reduced-motion preference everywhere: Motion will
 * skip transform and layout animations while keeping opacity fades.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

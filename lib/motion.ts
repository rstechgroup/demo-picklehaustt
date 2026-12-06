/** Shared motion tokens so every animation on the page feels related. */

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;
export const easeOutQuart = [0.25, 1, 0.5, 1] as const;
export const easeInOut = [0.65, 0, 0.35, 1] as const;

export const duration = {
  micro: 0.18,
  short: 0.32,
  medium: 0.6,
  long: 0.9,
} as const;

/** Snappy but not bouncy — used for selection indicators. */
export const selectSpring = {
  type: "spring",
  stiffness: 520,
  damping: 40,
  mass: 0.9,
} as const;

export const softSpring = {
  type: "spring",
  stiffness: 260,
  damping: 32,
} as const;

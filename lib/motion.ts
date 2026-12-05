export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const MOTION_EASE_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MOTION_DURATION = {
  fast: 0.24,
  base: 0.52,
  slow: 0.76,
  loader: 0.65,
} as const;

export const MOTION_STAGGER = {
  tight: 0.045,
  normal: 0.075,
  words: 0.055,
  chars: 0.018,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

export const MOTION_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};


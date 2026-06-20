/**
 * Shared motion primitives — easings, durations, and reusable variants.
 * Keeping these centralized ensures every animation in the app speaks
 * the same visual language.
 */
import type { Transition, Variants } from "framer-motion";

export const EASE_EXPO_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SOFT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const DURATIONS = {
  fast: 0.35,
  base: 0.6,
  slow: 0.9,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.base, ease: EASE_EXPO_OUT },
  },
};

export const stagger = (staggerChildren = 0.06, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

export const springSoft: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 0.6,
};

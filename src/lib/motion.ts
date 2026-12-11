import type { Variants } from "framer-motion";

/** Shared easing curves and durations so every animation feels like one system. */
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
};

export const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: duration.base, ease: ease.out } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    show: { opacity: 1, scale: 1, transition: { duration: duration.base, ease: ease.out } },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -48 },
    show: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.out } },
  },
  slideRight: {
    hidden: { opacity: 0, x: 48 },
    show: { opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.out } },
  },
} satisfies Record<string, Variants>;

export type VariantName = keyof typeof variants;

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

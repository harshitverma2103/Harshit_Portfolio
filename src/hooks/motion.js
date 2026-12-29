export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A pause that disappears for visitors who ask for reduced motion.
export const pause = (ms) => new Promise((resolve) => setTimeout(resolve, prefersStill() ? 0 : ms));

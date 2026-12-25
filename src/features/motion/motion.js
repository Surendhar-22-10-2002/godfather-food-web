/**
 * Single dynamic import of framer-motion.
 * All motion-dependent components import from here so framer-motion
 * is loaded exactly once, on first use, and never blocks the initial
 * entry bundle.
 */
export const motionPromise = import('framer-motion');

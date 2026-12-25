/**
 * Ultra-lightweight lazy AnimatePresence.
 *
 * Renders children immediately, then swaps in framer-motion's AnimatePresence
 * once framer-motion loads. Before framer-motion loads, children are shown
 * without exit animations (acceptable fallback).
 *
 * framer-motion is imported exactly once and cached module-wide.
 */
import { useState, useEffect } from 'react';
import { motionPromise } from '../../features/motion/motion';

export function LazyAnimatePresence({ children, ...props }) {
  const [AnimatePresence, setAnimatePresence] = useState(null);

  useEffect(() => {
    motionPromise.then((m) => setAnimatePresence(m.AnimatePresence));
  }, []);

  if (!AnimatePresence) return <>{children}</>;
  return <AnimatePresence {...props}>{children}</AnimatePresence>;
}

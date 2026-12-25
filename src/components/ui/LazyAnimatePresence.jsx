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
    let cancelled = false;
    motionPromise.then((m) => {
      if (!cancelled) {
        setAnimatePresence(m.AnimatePresence);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Guard against null/undefined children (e.g. inside createPortal)
  const safeChildren = children ?? null;

  if (!AnimatePresence) return <>{safeChildren}</>;
  return <AnimatePresence {...props}>{safeChildren}</AnimatePresence>;
}

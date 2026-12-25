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

export function LazyAnimatePresence(props = {}) {
  const { children, ...rest } = props;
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

  // Before framer-motion loads, just show children without exit animation.
  if (!AnimatePresence) {
    return children != null ? <>{children}</> : null;
  }
  return <AnimatePresence {...rest}>{children}</AnimatePresence>;
}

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
  const { children, ...rest } = props ?? {};
  // Store in an object: passing a function directly to a state setter makes
  // React call it as an updater with the previous state (null).
  const [presence, setPresence] = useState(null);

  useEffect(() => {
    let cancelled = false;
    motionPromise.then((m) => {
      if (!cancelled) {
        setPresence({ Comp: m.AnimatePresence });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Before framer-motion loads, just show children without exit animation.
  const AnimatePresence = presence?.Comp;
  if (!AnimatePresence) {
    return children != null ? <>{children}</> : null;
  }
  return <AnimatePresence {...rest}>{children}</AnimatePresence>;
}

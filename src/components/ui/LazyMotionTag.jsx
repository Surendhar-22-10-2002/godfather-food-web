/**
 * Ultra-lightweight lazy motion component.
 *
 * Renders a plain HTML element initially (no layout shift), then swaps to
 * framer-motion's `motion.<tag>` once framer-motion is dynamically imported.
 * All props (animate, variants, transition, style, event handlers, etc.) are
 * passed through. Motion-specific props are simply ignored by the plain
 * element before framer-motion loads.
 *
 * framer-motion is imported exactly once and cached module-wide.
 */
import { useState, useEffect } from 'react';
import { motionPromise } from '../../features/motion/motion';

const tagCache = {};

export function LazyMotionTag({ as = 'div', children, ...props }) {
  const [MotionTag, setMotionTag] = useState(() => tagCache[as] || null);

  useEffect(() => {
    if (tagCache[as]) return;
    let cancelled = false;
    motionPromise.then((m) => {
      if (!cancelled) {
        tagCache[as] = m.motion[as];
        setMotionTag(m.motion[as]);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [as]);

  const Tag = MotionTag || as;
  return <Tag {...props}>{children}</Tag>;
}

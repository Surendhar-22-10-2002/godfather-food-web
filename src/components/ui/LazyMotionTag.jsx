/**
 * Ultra-lightweight lazy motion component.
 *
 * Renders a plain HTML element initially (no layout shift), then swaps to
 * framer-motion's `motion.<tag>` once framer-motion is dynamically imported.
 * All props (animate, variants, transition, style, event handlers, etc.) are
 * passed through. Motion-specific props (layoutId, etc.) are stripped before
 * they reach a plain DOM element so React never complains.
 *
 * framer-motion is imported exactly once and cached module-wide.
 */
import { useState, useEffect } from 'react';
import { motionPromise } from '../../features/motion/motion';
import { isEntranceSuppressed } from '../../features/motion/entranceGate';

// Framer-motion-specific props that should never reach a plain DOM element.
const MOTION_PROPS = new Set([
  'animate',
  'initial',
  'exit',
  'whileInView',
  'whileFocus',
  'whileHover',
  'whileTap',
  'drag',
  'dragConstraints',
  'dragElastic',
  'dragMomentum',
  'layout',
  'layoutId',
  'layoutScroll',
  'layoutRoot',
  'variant',
  'variants',
  'transition',
  'transformValues',
  'inherit',
  'onAnimationComplete',
  'onAnimationStart',
  'onBeforeLayoutMeasure',
  'onLayoutMeasure',
  'onLayoutAnimationComplete',
  'onViewportEnter',
  'onViewportLeave',
]);

const tagCache = {};

export function LazyMotionTag({ as = 'div', children, ...props }) {
  // Remembered for this instance's lifetime: elements mounted during a View
  // Transition route commit start at their final state ("initial: false") so
  // the incoming snapshot is never captured at opacity: 0, even if
  // framer-motion finishes loading after the transition ends.
  const [suppressInitial] = useState(() => isEntranceSuppressed());
  // Store in an object: passing a component function directly to a state
  // setter makes React call it as an updater with the previous state (null).
  const [loaded, setLoaded] = useState(() => (tagCache[as] ? { as, Comp: tagCache[as] } : null));

  useEffect(() => {
    if (tagCache[as]) return;
    let cancelled = false;
    motionPromise.then((m) => {
      if (!cancelled) {
        tagCache[as] = m.motion[as];
        setLoaded({ as, Comp: m.motion[as] });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [as]);

  const MotionTag = loaded?.as === as ? loaded.Comp : tagCache[as] || null;
  const Tag = MotionTag || as;

  const shouldSuppressInitial =
    MotionTag &&
    suppressInitial &&
    Object.prototype.hasOwnProperty.call(props, 'initial') &&
    props.initial !== false;
  const effectiveProps = shouldSuppressInitial ? { ...props, initial: false } : props;

  // Before framer-motion loads, strip motion-specific props so they don't
  // reach the DOM and trigger React warnings.
  const plainProps = MotionTag
    ? effectiveProps
    : Object.fromEntries(Object.entries(effectiveProps).filter(([k]) => !MOTION_PROPS.has(k)));

  return <Tag {...plainProps}>{children}</Tag>;
}

import { motion } from 'framer-motion';
import { EASE_SMOOTH } from './motionPresets';

const TAGS = {
  div: motion.div,
  li: motion.li,
  span: motion.span,
  article: motion.article,
  section: motion.section,
  figure: motion.figure,
  ul: motion.ul,
};

const PRESETS = {
  up: (y) => ({ hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }),
  fade: () => ({ hidden: { opacity: 0 }, show: { opacity: 1 } }),
  left: (y) => ({ hidden: { opacity: 0, x: -y }, show: { opacity: 1, x: 0 } }),
  right: (y) => ({ hidden: { opacity: 0, x: y }, show: { opacity: 1, x: 0 } }),
  scale: (y) => ({ hidden: { opacity: 0, y, scale: 0.975 }, show: { opacity: 1, y: 0, scale: 1 } }),
};

function presetFor(variant, y) {
  return (PRESETS[variant] || PRESETS.up)(y);
}

/**
 * One-shot reveal for below-the-fold content. Only opacity + a small transform
 * are animated, and Framer's global MotionConfig reducedMotion="user" strips
 * the transforms for visitors who prefer reduced motion.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  variant = 'up',
  duration = 0.6,
  once = true,
  amount = 0.15,
  as = 'div',
  ...rest
}) {
  const MotionTag = TAGS[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={presetFor(variant, y)}
      transition={{ duration, ease: EASE_SMOOTH, delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Container that reveals its direct <StaggerItem> children one after another
 * when it enters the viewport. Everything shares the parent's reveal trigger.
 */
export function Stagger({
  children,
  className = '',
  stagger = 0.07,
  delay = 0,
  once = true,
  amount = 0.12,
  as = 'div',
  ...rest
}) {
  const MotionTag = TAGS[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  children,
  className = '',
  y = 14,
  variant = 'up',
  duration = 0.55,
  as = 'div',
  ...rest
}) {
  const MotionTag = TAGS[as] || motion.div;
  const preset = presetFor(variant, y);
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: preset.hidden,
        show: { ...preset.show, transition: { duration, ease: EASE_SMOOTH } },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

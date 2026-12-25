import { LazyMotionTag } from './LazyMotionTag';
import { EASE_SMOOTH } from './motionPresets';

const TAGS = {
  div: 'div',
  li: 'li',
  span: 'span',
  article: 'article',
  section: 'section',
  figure: 'figure',
  ul: 'ul',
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
 * are animated. Uses lazy motion tag so framer-motion loads on demand.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  variant = 'up',
  duration = 0.6,
  as = 'div',
  ...rest
}) {
  const Tag = TAGS[as] || 'div';
  return (
    <LazyMotionTag
      as={Tag}
      className={className}
      initial={{ opacity: 0, ...(variant === 'scale' ? { scale: 0.975 } : {}), ...(variant !== 'fade' ? (variant === 'left' ? { x: -y } : variant === 'right' ? { x: y } : { y }) : {}) }}
      animate={{ opacity: 1, ...(variant === 'scale' ? { scale: 1 } : {}), ...(variant !== 'fade' ? (variant === 'left' ? { x: 0 } : variant === 'right' ? { x: 0 } : { y: 0 }) : {}) }}
      transition={{ duration, ease: EASE_SMOOTH, delay }}
      {...rest}
    >
      {children}
    </LazyMotionTag>
  );
}

/**
 * Container that reveals its direct children one after another.
 */
export function Stagger({
  children,
  className = '',
  as = 'div',
  ...rest
}) {
  const Tag = TAGS[as] || 'div';
  return (
    <LazyMotionTag
      as={Tag}
      className={className}
      {...rest}
    >
      {children}
    </LazyMotionTag>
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
  const Tag = TAGS[as] || 'div';
  const preset = presetFor(variant, y);
  return (
    <LazyMotionTag
      as={Tag}
      className={className}
      initial={preset.hidden}
      animate={preset.show}
      transition={{ duration, ease: EASE_SMOOTH }}
      {...rest}
    >
      {children}
    </LazyMotionTag>
  );
}

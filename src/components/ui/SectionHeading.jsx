import { LazyMotionTag } from './LazyMotionTag';
import { EASE_SMOOTH } from './motionPresets';

const lineVariants = {
  hidden: { scaleX: 0, opacity: 0 },
  show: { scaleX: 1, opacity: 0.7, transition: { duration: 0.65, ease: EASE_SMOOTH } },
};

export function SectionHeading({ eyebrow, title, lead, align = 'left', light = false, action, className = '' }) {
  const alignClass = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <div className={`flex max-w-3xl flex-col ${alignClass} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow eyebrow-lined ${light ? 'eyebrow-light' : ''}`}>
          <LazyMotionTag as="span" className="eyebrow-line" variants={lineVariants} aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3.5 text-balance text-[2.05rem] leading-[1.02] sm:mt-4 sm:text-5xl sm:leading-[0.98] lg:text-[3.6rem] ${
          light ? 'text-cream-light' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-4 max-w-2xl text-pretty text-[0.93rem] leading-relaxed sm:mt-5 sm:text-[0.98rem] ${
            light ? 'text-cream/75' : 'text-charcoal/70'
          }`}
        >
          {lead}
        </p>
      )}
      {action && <div className="mt-6 sm:mt-7">{action}</div>}
    </div>
  );
}

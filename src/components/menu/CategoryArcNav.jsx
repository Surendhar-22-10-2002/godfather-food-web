import { useEffect, useMemo, useRef, useState } from 'react';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';

const EASE = [0.22, 1, 0.36, 1];

// Geometry of the curved navigation path (px).
const ROW_H = 40; // vertical distance between two category stops
const ITEM_H = 36; // height of the pill/button
const CURVE = 22; // horizontal bulge at the middle of the arc
const GUTTER = 36; // right-hand lane that holds the gold path + arrow controls
const PILL_INSET = GUTTER + CURVE; // space reserved on the right of every button
const PREVIEW_SIZES = '(min-width: 1280px) 264px, 244px';

/** Bulge to the right in the middle of the list and return to 0 at both ends. */
function curveX(index, count) {
  if (count <= 1) return 0;
  return Math.sin(Math.PI * (index / (count - 1))) * CURVE;
}

/** Catmull-Rom → cubic Bézier so the gold guide line flows through every stop. */
function smoothPath(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.x) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/**
 * Sculpted image preview pinned to the bottom of the curved navigation. The
 * outgoing photo fades away while the incoming category photo fades in, and the
 * caption/count swap in step with the active stop.
 */
function CategoryPreview({ item, reduceMotion }) {
  const duration = reduceMotion ? 0 : 0.42;
  return (
    <div className="mt-3 shrink-0 px-0.5">
      <div className="media-frame relative h-[132px] overflow-hidden rounded-[1.35rem] border border-gold/35 bg-forest-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_26px_42px_-28px_rgba(4,57,43,0.9)]">
        <LazyAnimatePresence initial={false}>
          <LazyMotionTag
            as="div"
            key={item.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration, ease: EASE }}
            className="absolute inset-0"
          >
            <SmartImage
              src={item.image}
              alt=""
              className="absolute inset-0 h-full w-full"
              imgClassName="scale-[1.02]"
              sizes={PREVIEW_SIZES}
              transparent
              eager
              fetchPriority="low"
            />
          </LazyMotionTag>
        </LazyAnimatePresence>
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/30 to-transparent"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 p-3 pt-10">
          <div className="min-w-0">
            <p className="text-[0.56rem] font-bold uppercase tracking-[0.2em] text-gold-light">
              {item.id === 'all' ? 'The full menu' : 'Category'}
            </p>
            <LazyMotionTag
              as="p"
              key={item.id}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.26, ease: EASE }}
              className="truncate font-display text-[1.22rem] font-semibold leading-tight text-cream-light"
            >
              {item.name}
            </LazyMotionTag>
          </div>
          <span className="shrink-0 rounded-full border border-gold/45 bg-forest-deep/75 px-2.5 py-1 text-[0.62rem] font-extrabold tabular-nums text-gold-light">
            {item.count} {item.count === 1 ? 'dish' : 'dishes'}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Desktop category navigation: category stops sit on a gentle vertical arc with
 * a gold path flowing through them, a travelling forest/gold active marker,
 * hover-revealed previous/next controls and a live category photo preview.
 *
 * Purely presentational: MenuPage owns the active category (URL filter or
 * scroll-spy) and passes `onSelect`.
 */
export function CategoryArcNav({ items, activeId, onSelect }) {
  const reduceMotion = prefersReducedMotion();
  const stageRef = useRef(null);
  const listRef = useRef(null);
  const firstScrollRef = useRef(true);
  const [width, setWidth] = useState(0);

  const count = items.length;
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  );
  const activeItem = items[activeIndex] || items[0];
  const totalHeight = count * ROW_H + 6;

  // Measure the stage once and whenever the grid column changes width.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const update = () => setWidth(Math.round(el.clientWidth));
    update();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', update, { passive: true });
      return () => window.removeEventListener('resize', update);
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep the active stop centred inside the arc viewport.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const centered = activeIndex * ROW_H + ROW_H / 2 - list.clientHeight / 2;
    const top = Math.max(0, Math.min(list.scrollHeight - list.clientHeight, centered));
    const smooth = !firstScrollRef.current && !reduceMotion;
    firstScrollRef.current = false;
    if (typeof list.scrollTo === 'function') {
      list.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
    } else {
      list.scrollTop = top;
    }
  }, [activeIndex, reduceMotion]);

  const guide = useMemo(() => {
    if (!width) return { d: '', points: [] };
    const points = items.map((_, index) => ({
      x: curveX(index, count) + width - 20 - CURVE,
      y: index * ROW_H + ROW_H / 2,
    }));
    return { d: smoothPath(points), points };
  }, [items, count, width]);

  const pillWidth = width > 0 ? width - PILL_INSET : 0;
  const offsetY = (ROW_H - ITEM_H) / 2;
  const transition = { duration: reduceMotion ? 0 : 0.46, ease: EASE };

  const goTo = (index) => {
    const next = items[index];
    if (next && next.id !== activeId) onSelect(next.id);
  };

  return (
    <div className="arc-group glass-light relative sticky top-[calc(var(--header-height)+1.25rem)] flex h-[min(760px,calc(100svh-var(--header-height)-2.5rem))] flex-col overflow-hidden rounded-[1.9rem] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_30px_60px_-40px_rgba(7,81,61,0.55)] xl:p-4">
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(200,166,107,0.24),transparent_68%)]"
        aria-hidden="true"
      />

      {/* Panel heading */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 px-1.5 pb-2.5 pt-1">
        <div>
          <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-deep">Browse categories</p>
          <p className="mt-0.5 font-display text-[1.35rem] font-semibold leading-none text-forest">Find your dish</p>
        </div>
        <span className="shrink-0 rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-gold-deep">
          {count} stops
        </span>
      </div>

      {/* Curved category path */}
      <div ref={stageRef} className="arc-stage relative z-10 min-h-0 flex-1">
        <nav aria-label="Menu categories" className="h-full">
          <div ref={listRef} className="arc-scroll h-full overflow-y-auto overscroll-contain">
            <div className="relative" style={{ height: totalHeight }}>
              {/* Gold guide path drawn through the curve */}
              {width > 0 && guide.d ? (
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-0 overflow-visible"
                  width={width}
                  height={totalHeight}
                  viewBox={`0 0 ${width} ${totalHeight}`}
                >
                  <defs>
                    <linearGradient id="arc-nav-gold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e2c999" stopOpacity="0.35" />
                      <stop offset="50%" stopColor="#c8a66b" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#a8864b" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path d={guide.d} fill="none" stroke="#c8a66b" strokeOpacity="0.18" strokeWidth="7" strokeLinecap="round" />
                  <path
                    d={guide.d}
                    fill="none"
                    stroke="url(#arc-nav-gold)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  {guide.points.map((point, index) => (
                    <circle
                      key={items[index].id}
                      cx={point.x}
                      cy={point.y}
                      r={index === activeIndex ? 2.6 : 2}
                      fill={index === activeIndex ? '#e2c999' : '#c8a66b'}
                      fillOpacity={index === activeIndex ? 1 : 0.7}
                    />
                  ))}
                </svg>
              ) : null}

              {/* Travelling active marker */}
              {pillWidth > 0 && (
                <LazyMotionTag
                  as="div"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 z-[1] rounded-full border border-gold/45 bg-gradient-to-b from-forest-soft via-forest to-forest-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(0,0,0,0.22),0_16px_26px_-14px_rgba(7,81,61,0.9)]"
                  style={{ width: pillWidth, height: ITEM_H }}
                  initial={false}
                  animate={{
                    x: curveX(activeIndex, count),
                    y: activeIndex * ROW_H + offsetY,
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={transition}
                >
                  <span className="absolute right-[-21px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-gold-light shadow-[0_0_0_3px_rgba(200,166,107,0.25),0_0_14px_3px_rgba(226,201,153,0.75)]" />
                </LazyMotionTag>
              )}

              {/* Category stops */}
              {items.map((item, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    aria-pressed={active}
                    className={`group/stop absolute left-0 top-0 z-10 flex items-center justify-between gap-2 rounded-full pl-3.5 pr-2.5 text-left text-[0.78rem] font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-1 xl:text-[0.82rem] ${
                      active
                        ? 'text-cream-light'
                        : 'text-forest/75 hover:bg-white/70 hover:text-forest'
                    }`}
                    style={{
                      width: `calc(100% - ${PILL_INSET}px)`,
                      height: ITEM_H,
                      transform: `translate3d(${curveX(index, count)}px, ${index * ROW_H + offsetY}px, 0)`,
                    }}
                  >
                    <span className="min-w-0 truncate">{item.name}</span>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 text-[0.62rem] font-extrabold tabular-nums transition-colors duration-300 ${
                        active
                          ? 'bg-white/10 text-gold-light'
                          : 'bg-forest/[0.05] text-charcoal/45 group-hover/stop:bg-gold/15 group-hover/stop:text-forest/75'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Soft fade masks so stops dissolve behind the heading and preview */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-5 bg-gradient-to-b from-[#faf5ea] to-transparent" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-5 bg-gradient-to-t from-[#faf5ea] to-transparent" aria-hidden="true" />

        {/* Hover-revealed previous / next controls */}
        <div className="pointer-events-none absolute inset-y-1 right-0 z-30 flex w-9 flex-col items-center justify-between">
          <button
            type="button"
            className="arc-control flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-cream-light/95 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_18px_-12px_rgba(7,81,61,0.7)] backdrop-blur-md hover:border-gold hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_22px_-12px_rgba(7,81,61,0.75)]"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex <= 0}
            aria-label="Previous category"
          >
            <ChevronUp size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="arc-control flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-cream-light/95 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_18px_-12px_rgba(7,81,61,0.7)] backdrop-blur-md hover:border-gold hover:bg-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_22px_-12px_rgba(7,81,61,0.75)]"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex >= count - 1}
            aria-label="Next category"
          >
            <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live category photo preview */}
      <CategoryPreview item={activeItem} reduceMotion={reduceMotion} />

      <p className="relative z-10 mt-2.5 shrink-0 border-t border-forest/10 px-1.5 pt-2.5 text-[0.66rem] leading-relaxed text-charcoal/50">
        Dishes marked <strong className="font-bold text-forest">V</strong> are vegetarian, as printed on the menu. Please tell us
        about any allergies.
      </p>
    </div>
  );
}

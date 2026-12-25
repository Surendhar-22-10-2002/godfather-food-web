import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp, LayoutGrid, Search, X } from 'lucide-react';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { SmartImage } from '../ui/SmartImage';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';

const EASE = [0.22, 1, 0.36, 1];
const PREVIEW_SIZES = '(min-width: 1280px) 264px, 244px';

/**
 * Sculpted image preview pinned to the bottom of the rail. The outgoing photo
 * fades away while the incoming category photo fades in, and the caption/count
 * swap in step with the active row.
 */
function CategoryPreview({ item, reduceMotion }) {
  const duration = reduceMotion ? 0 : 0.55;
  return (
    <div className="relative z-10 mt-3 shrink-0 px-0.5">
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
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: EASE }}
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
 * Desktop category navigation: a sticky directory panel with a live category
 * filter, a scrollable list of category rows and a highlighted active stop.
 *
 * Two-way sync with the menu:
 * - Scrolling the menu updates the active category (MenuPage scroll-spy) and
 *   this rail smoothly centres the matching row.
 * - Clicking a row (or stepping with the arrow controls) asks MenuPage to move
 *   the menu to that category, and the rail follows the new active row.
 *
 * Purely presentational: MenuPage owns the active category and passes
 * `onSelect`.
 */
export function CategoryArcNav({ items, activeId, onSelect }) {
  const reduceMotion = prefersReducedMotion();
  const [query, setQuery] = useState('');
  const listRef = useRef(null);
  const rowRefs = useRef({});
  const firstScrollRef = useRef(true);

  const count = items.length;
  const normalizedQuery = query.trim().toLowerCase();

  const visibleItems = useMemo(
    () =>
      normalizedQuery
        ? items.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
        : items,
    [items, normalizedQuery],
  );

  const stepList = visibleItems;
  const stepIndex = stepList.findIndex((item) => item.id === activeId);
  const canPrev = stepIndex > 0;
  const canNext = stepIndex >= 0 && stepIndex < stepList.length - 1;
  const activeIndex = items.findIndex((item) => item.id === activeId);
  const activeItem = items[Math.max(0, activeIndex)] || items[0];

  // Keep the active row centred in the rail: fires both when the visitor
  // scrolls the menu (scroll-spy) and when a row / arrow control is used.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const row = rowRefs.current[activeId];
    if (!row) {
      if (!firstScrollRef.current) {
        if (typeof list.scrollTo === 'function') {
          list.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        } else {
          list.scrollTop = 0;
        }
      }
      return;
    }
    const listRect = list.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    const rowTop = rowRect.top - listRect.top + list.scrollTop;
    const maxTop = Math.max(0, list.scrollHeight - list.clientHeight);
    const target = Math.max(0, Math.min(maxTop, rowTop - (list.clientHeight - rowRect.height) / 2));
    const instant = firstScrollRef.current;
    firstScrollRef.current = false;
    if (Math.abs(list.scrollTop - target) < 1) return;
    if (typeof list.scrollTo === 'function') {
      list.scrollTo({ top: target, behavior: instant || reduceMotion ? 'auto' : 'smooth' });
    } else {
      list.scrollTop = target;
    }
  }, [activeId, normalizedQuery, reduceMotion]);

  const goToStep = (direction) => {
    if (stepIndex < 0) return;
    const next = stepList[stepIndex + direction];
    if (next && next.id !== activeId) onSelect(next.id);
  };

  const arrowClass =
    'arc-control flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-white/70 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_12px_-8px_rgba(7,81,61,0.5)]';

  return (
    <div className="arc-group glass-light relative sticky top-[calc(var(--header-height)+1.25rem)] flex h-[min(760px,calc(100svh-var(--header-height)-2.5rem))] min-h-[420px] flex-col overflow-hidden rounded-[1.9rem] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_30px_60px_-40px_rgba(7,81,61,0.55)] xl:p-4">
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(200,166,107,0.24),transparent_68%)]"
        aria-hidden="true"
      />

      {/* Panel heading + show-all shortcut */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 px-1.5 pb-3 pt-1">
        <div>
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-gold-deep">Browse the menu</p>
          <p className="mt-1 flex items-baseline gap-2 font-display text-[1.5rem] font-semibold leading-none text-forest">
            Categories
            <span className="rounded-full bg-forest/[0.07] px-2 py-0.5 font-sans text-[0.62rem] font-extrabold tabular-nums text-forest/60">
              {count}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelect('all')}
          aria-label="Show all dishes"
          title="Show all dishes"
          className="arc-all flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-white/70 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_6px_12px_-8px_rgba(7,81,61,0.5)]"
        >
          <LayoutGrid size={15} aria-hidden="true" />
        </button>
      </div>

      {/* Category filter */}
      <label className="relative z-10 mt-0.5 block shrink-0 px-0.5">
        <span className="sr-only">Filter categories</span>
        <Search
          size={14}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest/45"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter categories..."
          className="arc-filter w-full rounded-[0.95rem] border border-forest/12 bg-white/60 py-2.5 pl-9 pr-9 text-[0.8rem] font-semibold text-forest placeholder:font-medium placeholder:text-charcoal/40"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear category filter"
            className="arc-clear absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-forest/55"
          >
            <X size={13} aria-hidden="true" />
          </button>
        ) : null}
      </label>

      {/* Scrollable category rows */}
      <div className="relative z-10 mt-3 min-h-0 flex-1">
        <nav aria-label="Menu categories" className="h-full">
          <div ref={listRef} className="arc-scroll h-full overflow-y-auto overscroll-contain pr-1">
            {visibleItems.length ? (
              <ul className="flex flex-col gap-1 py-0.5">
                {visibleItems.map((item, index) => {
                  const active = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        ref={(el) => {
                          if (el) rowRefs.current[item.id] = el;
                          else delete rowRefs.current[item.id];
                        }}
                        onClick={() => onSelect(item.id)}
                        aria-pressed={active}
                        aria-label={`${item.name} — ${item.count} ${item.count === 1 ? 'dish' : 'dishes'}`}
                        className="arc-row"
                      >
                        <span
                          className={`arc-row-icon flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[0.82rem] border ${
                            active
                              ? 'border-gold/70 bg-gradient-to-br from-forest-soft via-forest to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_16px_-10px_rgba(4,57,43,0.85)]'
                              : 'border-white/85 bg-cream-light text-forest/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_5px_10px_-8px_rgba(7,81,61,0.45)]'
                          }`}
                        >
                          {item.id === 'all' ? (
                            <LayoutGrid size={17} strokeWidth={1.9} aria-hidden="true" />
                          ) : (
                            <SmartImage
                              src={item.image}
                              alt=""
                              className="h-full w-full p-1"
                              imgClassName="drop-shadow-[0_2px_3px_rgba(4,57,43,0.28)]"
                              sizes="56px"
                              fit="contain"
                              transparent
                              eager={index < 8}
                              fetchPriority="low"
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`arc-row-name block truncate text-[0.84rem] font-bold leading-tight ${
                              active ? 'text-forest' : 'text-charcoal/78'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span
                            className={`arc-row-count mt-0.5 block text-[0.62rem] font-bold uppercase tracking-[0.13em] ${
                              active ? 'text-gold-deep' : 'text-charcoal/42'
                            }`}
                          >
                            {item.count} {item.count === 1 ? 'dish' : 'dishes'}
                          </span>
                        </span>
                        {active ? (
                          <span
                            className="arc-row-dot flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                            aria-hidden="true"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
                          </span>
                        ) : (
                          <ChevronRight size={14} className="arc-row-chevron shrink-0 text-forest/45" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-4 py-8 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest/[0.06] text-forest/60">
                  <Search size={17} aria-hidden="true" />
                </span>
                <p className="mt-3 font-display text-[1.15rem] font-semibold leading-none text-forest">No categories found</p>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/55">Try a shorter word or clear the filter.</p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="arc-clear mt-3 rounded-full border border-forest/15 bg-white/75 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-forest"
                >
                  Clear filter
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Soft fade masks so rows dissolve at the rail edges */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 bg-gradient-to-b from-[#faf5ea] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-gradient-to-t from-[#faf5ea] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Live category photo preview pinned to the bottom of the rail */}
      <CategoryPreview item={activeItem} reduceMotion={reduceMotion} />

      {/* Previous / next category controls */}
      <div className="relative z-10 mt-3 flex shrink-0 items-center justify-between gap-2 border-t border-forest/10 px-1.5 pt-3">
        <button
          type="button"
          className={arrowClass}
          onClick={() => goToStep(-1)}
          disabled={!canPrev}
          aria-label="Previous category"
        >
          <ChevronUp size={15} aria-hidden="true" />
        </button>
        <p className="min-w-0 flex-1 truncate text-center text-[0.62rem] font-bold uppercase tracking-[0.16em] text-forest/55">
          {stepIndex >= 0
            ? `${stepIndex + 1} / ${stepList.length} · ${stepList[stepIndex].name}`
            : visibleItems.length
              ? 'Select a category'
              : 'No matches'}
        </p>
        <button
          type="button"
          className={arrowClass}
          onClick={() => goToStep(1)}
          disabled={!canNext}
          aria-label="Next category"
        >
          <ChevronDown size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Leaf, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useProgressiveCount } from '../hooks/useProgressiveCount';
import { prefersReducedMotion, useMediaQuery } from '../hooks/useMediaQuery';
import { isEntranceSuppressed } from '../features/motion/entranceGate';
import { CategoryArcNav } from '../components/menu/CategoryArcNav';
import { ItemCard } from '../components/menu/ItemCard';
import { MenuSearchBar } from '../components/menu/MenuSearchBar';
import { categories, categoryMap } from '../features/menu/data/categories';
import { menuItems } from '../features/menu/data/menuData';
import { selectFilteredMenu } from '../features/menu/menuSelectors';

const sortOptions = [
  { value: 'menu', label: 'Menu order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A–Z' },
];

// Rough placeholder height for a category that has not been mounted yet, so
// deferred sections reserve space and the scrollbar does not jump.
function estimateGridHeight(count, isSm, isXl) {
  if (!count) return 0;
  const columns = isXl ? 3 : isSm ? 2 : 1;
  const rows = Math.ceil(count / columns);
  // Mobile (<640px) cards are single-row (~143px tall); from 640px up they are
  // image-top cards (~380px tall). Tight placeholders keep CLS low while
  // unmounted sections wait to be revealed.
  const rowHeight = isSm ? 384 : 145;
  const gap = isSm ? 20 : 16;
  return rows * rowHeight + Math.max(0, rows - 1) * gap;
}

/**
 * One category block of the grouped "All dishes" view. Sections far below the
 * fold wait until they are within ~1200px of the viewport, then mount their
 * cards in small idle slices. Everything still ends up in the DOM as the
 * visitor scrolls — nothing is paginated away or hidden.
 */
function ActiveCategoryGrid({ items, animate = false }) {
  const count = useProgressiveCount(items.length, { initial: 12, batch: 8 });
  return (
    <div className={`grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 ${animate ? 'menu-grid-enter' : ''}`}>
      {items.slice(0, count).map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

const MenuCategorySection = memo(function MenuCategorySection({ cat, items, priority }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(
    () => Boolean(priority) || typeof IntersectionObserver === 'undefined',
  );
  const isSm = useMediaQuery('(min-width: 640px)');
  const isXl = useMediaQuery('(min-width: 1280px)');

  useEffect(() => {
    if (active) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1200px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id={cat.id}
      className="menu-section-anchor content-auto"
      aria-labelledby={`cat-${cat.id}`}
      style={active ? undefined : { minHeight: estimateGridHeight(items.length, isSm, isXl) + 150 }}
    >
      <div className="menu-chapter-head mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <span className="menu-chapter-ghost" aria-hidden="true">
          {String(cat.range[0]).padStart(2, '0')}
        </span>
        <div className="flex items-end gap-3.5">
          <span className="menu-chapter-num font-display text-[1.25rem] font-semibold leading-none" aria-hidden="true">
            {String(cat.range[0]).padStart(2, '0')}
          </span>
          <div>
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-gold-deep">
              #{cat.range[0]}
              {cat.range[1] !== cat.range[0] ? `–${cat.range[1]}` : ''} · {items.length} {items.length === 1 ? 'dish' : 'dishes'}
            </p>
            <h2 id={`cat-${cat.id}`} className="mt-1 font-display text-[2.1rem] font-semibold leading-none text-forest sm:text-[2.6rem]">
              {cat.name}
            </h2>
          </div>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-charcoal/60 sm:text-right">{cat.description}</p>
      </div>
      <div className="rule-gold mb-5" aria-hidden="true" />
      {active ? <ActiveCategoryGrid items={items} animate={!priority} /> : <div aria-hidden="true" />}
    </section>
  );
});

/** Filtered / search results grid: first slice now, the rest in idle batches. */
function ProgressiveFilteredGrid({ items, animate = false }) {
  const count = useProgressiveCount(items.length, { initial: 12, batch: 8 });
  return (
    <div className={`mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 ${animate ? 'menu-grid-enter' : ''}`}>
      {items.slice(0, count).map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default function MenuPage() {
  usePageMeta({
    title: 'Full Menu — 213 Dishes',
    description:
      'Browse all 213 dishes at The Godfather Food, Driffield: pizzas, garlic bread, calzones, kebabs, burgers, grills, wraps, pasta, salads, sides, chicken boxes, Indian starters, tandoori, curries, rice, biryani, naan, desserts and drinks.',
    path: '/menu',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') || 'all';
  const category = categoryMap[rawCategory] ? rawCategory : 'all';

  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchResetKey, setSearchResetKey] = useState(0);
  const onDebouncedChange = useCallback((value) => setDebouncedQuery(value), []);
  const [vegOnly, setVegOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [sort, setSort] = useState('menu');
  const resultsRef = useRef(null);
  const railRef = useRef(null);
  const chipRefs = useRef({});
  const compactSearch = useMediaQuery('(max-width: 639px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [spyCategory, setSpyCategory] = useState('all');
  // A click-initiated smooth scroll passes through every section between the
  // start and target, so pin the clicked stop until the visitor scrolls or
  // interacts again. This keeps the category rail from flickering mid-flight.
  const [pinnedCategory, setPinnedCategory] = useState(null);

  useEffect(() => {
    const release = () => setPinnedCategory((current) => (current === null ? current : null));
    const releaseOnNavKey = (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) release();
    };
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', releaseOnNavKey);
    return () => {
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', releaseOnNavKey);
    };
  }, []);

  // Keep the active category chip centred in the horizontal rail.
  useEffect(() => {
    const rail = railRef.current;
    const chip = chipRefs.current[category];
    if (!rail || !chip) return;
    const target = chip.offsetLeft - rail.clientWidth / 2 + chip.offsetWidth / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [category]);

  const counts = useMemo(
    () =>
      menuItems.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {}),
    [],
  );

  const filtered = useMemo(
    () =>
      selectFilteredMenu(menuItems, {
        category,
        query: debouncedQuery,
        vegetarianOnly: vegOnly,
        newOnly,
        sort,
      }),
    [category, debouncedQuery, vegOnly, newOnly, sort],
  );

  const isFiltering =
    Boolean(debouncedQuery.trim()) || vegOnly || newOnly || category !== 'all' || sort !== 'menu';
  const isGrouped = !isFiltering;

  const grouped = useMemo(() => {
    if (!isGrouped) return [];
    const byCategory = filtered.reduce((acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    }, {});
    return categories.map((cat) => ({ category: cat, items: byCategory[cat.id] || [] })).filter((g) => g.items.length > 0);
  }, [filtered, isGrouped]);

  // Desktop scroll-spy: in the grouped "All dishes" view a single
  // IntersectionObserver watches a thin line just below the sticky header
  // (matching the section scroll-margin). It only fires when a section edge
  // crosses that line, so there is no scroll handler and no per-frame work.
  useEffect(() => {
    if (!isDesktop || !isGrouped) return undefined;
    const ids = categories.map((cat) => cat.id);
    let sections = [];
    let observer = null;
    let resizeTimer = 0;
    let disposed = false;
    let line = 164;

    const computeActive = () => {
      // The last sections can never reach the spy line when the page bottoms
      // out, so treat the end of the page as the final stop.
      if (sections.length && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        return ids[sections.length - 1];
      }
      let passed = 'all';
      for (let i = 0; i < sections.length; i += 1) {
        const rect = sections[i].getBoundingClientRect();
        if (rect.top <= line + 1 && rect.bottom > line + 1) return ids[i];
        if (rect.top <= line + 1) passed = ids[i];
        else break;
      }
      // Above the first section the full-menu stop is active; inside a gap
      // between sections the last section that crossed the line stays active.
      return passed;
    };

    const onIntersect = () => {
      if (disposed) return;
      setSpyCategory(computeActive());
    };

    // Keep the background scroll-spy current when a click-initiated smooth
    // scroll settles; the pinned stop stays highlighted until the visitor
    // scrolls by wheel / touch / keyboard or picks another category.
    const onScrollEnd = () => {
      if (!disposed) setSpyCategory(computeActive());
    };

    const setup = () => {
      if (observer) observer.disconnect();
      sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
      if (!sections.length) return;
      const rawHeader = window.getComputedStyle(document.documentElement).getPropertyValue('--header-height');
      const headerHeight = Number.parseFloat(rawHeader) || 88;
      line = headerHeight + 76;
      setSpyCategory(computeActive());
      if (typeof IntersectionObserver === 'undefined') return;
      const bottomInset = Math.max(0, window.innerHeight - line - 2);
      observer = new IntersectionObserver(onIntersect, {
        rootMargin: `-${Math.round(line)}px 0px -${Math.round(bottomInset)}px 0px`,
        threshold: 0,
      });
      sections.forEach((section) => observer.observe(section));
    };

    setup();
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (!disposed) setup();
      }, 160);
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scrollend', onScrollEnd);
    return () => {
      disposed = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scrollend', onScrollEnd);
      if (observer) observer.disconnect();
    };
  }, [isDesktop, isGrouped]);

  const navItems = useMemo(
    () => [
      { id: 'all', name: 'All dishes', count: menuItems.length, image: '/images/menu/spread.webp' },
      ...categories.map((cat) => ({ id: cat.id, name: cat.name, count: counts[cat.id] || 0, image: cat.image })),
    ],
    [counts],
  );

  const setCategory = useCallback(
    (nextCategory) => {
      const next = new URLSearchParams(searchParams);
      if (nextCategory === 'all') next.delete('category');
      else next.set('category', nextCategory);
      setSearchParams(next, { replace: true });
      window.setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }, 60);
    },
    [searchParams, setSearchParams],
  );

  const activeNavId = isGrouped ? (pinnedCategory ?? spyCategory) : category;

  const handleArcSelect = useCallback(
    (id) => {
      if (!isGrouped) {
        setCategory(id);
        return;
      }
      setPinnedCategory(id);
      const target = id === 'all' ? resultsRef.current : document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [isGrouped, setCategory],
  );

  const clearFilters = () => {
    setVegOnly(false);
    setNewOnly(false);
    setSort('menu');
    setDebouncedQuery('');
    setSearchResetKey((key) => key + 1);
    setCategory('all');
  };

  const filterKey = `${category}|${debouncedQuery.trim().toLowerCase()}|${vegOnly ? 'v' : ''}${newOnly ? 'n' : ''}|${sort}`;
  // Fade the results grid when a filter/category swaps it after the page is on
  // screen. The grid that arrives with the route itself stays static so it is
  // never captured at opacity: 0 inside a View Transition snapshot.
  const [arrivedViaViewTransition] = useState(() => isEntranceSuppressed());
  const [initialFilterKey] = useState(filterKey);
  const animateResults = filterKey !== initialFilterKey || !arrivedViaViewTransition;

  return (
    <div className="bg-cream">
      {/* Page header */}
      <section className="surface-forest relative overflow-hidden">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full border border-gold/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[12%] top-8 hidden h-2 w-2 rounded-full bg-gold/70 shadow-[0_0_18px_6px_rgba(200,166,107,0.35)] lg:block"
          aria-hidden="true"
        />
        <span className="menu-hero-ghost hidden lg:block" aria-hidden="true">
          {menuItems.length}
        </span>
        <div className="container-lux relative z-[2] pb-5 pt-4 sm:py-16 lg:py-20">
          <div className="animate-fade-up">
          <span className="eyebrow eyebrow-light">
            {compactSearch ? `Explore · ${menuItems.length} dishes` : `Full menu · ${menuItems.length} dishes · ${categories.length} categories`}
          </span>
          <h1 className="mt-2.5 max-w-4xl text-balance text-[2rem] leading-[0.98] text-cream-light min-[400px]:text-[2.25rem] sm:mt-5 sm:text-6xl sm:leading-[0.94] lg:text-7xl">
            {compactSearch ? 'What are you craving?' : 'The full Godfather menu,'}
            <em className="block font-display italic text-gold-light">
              {compactSearch ? 'From pizza to biryani.' : 'from pizza to biryani.'}
            </em>
          </h1>
          <p className="mt-2.5 hidden max-w-2xl text-pretty text-sm leading-relaxed text-cream/70 sm:mt-5 sm:block sm:text-base">
            Every dish from our printed menu, numbered 1 to 213. Search by name or ingredient, browse by category, or filter
            for vegetarian dishes marked with a V.
          </p>

          <MenuSearchBar
            key={searchResetKey}
            debouncedQuery={debouncedQuery}
            resultCount={filtered.length}
            onDebouncedChange={onDebouncedChange}
            compact={compactSearch}
          />
          </div>
        </div>
      </section>

      {/* Mobile category rail — sticky under the header */}
      <div className="sticky top-[var(--header-height)] z-30 border-b border-forest/10 bg-cream-light/90 shadow-[0_10px_24px_-22px_rgba(7,81,61,0.5)] backdrop-blur-md lg:hidden">
        <nav
          ref={railRef}
          className="chip-scroll relative flex gap-2 overflow-x-auto px-5 py-2.5"
          aria-label="Menu categories"
        >
          <button
            type="button"
            ref={(el) => {
              chipRefs.current.all = el;
            }}
            onClick={() => setCategory('all')}
            aria-pressed={category === 'all'}
            className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[0.78rem] font-bold transition active:scale-[0.97] ${
              category === 'all'
                ? 'border-forest bg-forest text-cream-light shadow-[0_10px_20px_-14px_rgba(7,81,61,0.9)]'
                : 'border-forest/15 bg-white/80 text-forest'
            }`}
          >
            <span>All</span>
            <span className={`text-[0.66rem] font-extrabold tabular-nums ${category === 'all' ? 'text-gold-light' : 'text-charcoal/40'}`}>
              {menuItems.length}
            </span>
          </button>
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                ref={(el) => {
                  chipRefs.current[cat.id] = el;
                }}
                onClick={() => setCategory(cat.id)}
                aria-pressed={active}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[0.78rem] font-bold transition active:scale-[0.97] ${
                  active
                    ? 'border-forest bg-forest text-cream-light shadow-[0_10px_20px_-14px_rgba(7,81,61,0.9)]'
                    : 'border-forest/15 bg-white/80 text-forest'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[0.66rem] font-extrabold tabular-nums ${active ? 'text-gold-light' : 'text-charcoal/40'}`}>
                  {counts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="container-lux pb-8 pt-5 sm:py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[276px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[292px_minmax(0,1fr)]">
          {/* Desktop curved category navigation (mobile/tablet keep the sticky chip rail above) */}
          <aside className="hidden lg:block">
            <CategoryArcNav items={navItems} activeId={activeNavId} onSelect={handleArcSelect} />
          </aside>

          {/* Main menu content */}
          <div ref={resultsRef} className="min-w-0 scroll-mt-[calc(var(--header-height)+4.5rem)] lg:scroll-mt-[calc(var(--header-height)+1.5rem)]">
            <div className="glass-light flex flex-col gap-4 rounded-[1.5rem] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-gold-deep">
                  {category === 'all' ? 'Showing all categories' : categoryMap[category].name}
                </p>
                <p className="mt-1.5 font-display text-[1.7rem] font-semibold leading-none text-forest">
                  {filtered.length} {filtered.length === 1 ? 'dish' : 'dishes'}
                  {debouncedQuery.trim() ? <span className="font-sans text-sm font-semibold text-charcoal/50"> for “{debouncedQuery.trim()}”</span> : null}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setVegOnly((v) => !v)}
                  aria-pressed={vegOnly}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold transition active:scale-[0.97] ${
                    vegOnly ? 'border-forest bg-forest text-cream-light' : 'border-forest/15 bg-white/70 text-forest'
                  }`}
                >
                  <Leaf size={14} aria-hidden="true" />
                  Vegetarian only
                </button>
                <button
                  type="button"
                  onClick={() => setNewOnly((v) => !v)}
                  aria-pressed={newOnly}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-xs font-bold transition active:scale-[0.97] ${
                    newOnly ? 'border-forest bg-forest text-cream-light' : 'border-forest/15 bg-white/70 text-forest'
                  }`}
                >
                  <Sparkles size={14} aria-hidden="true" />
                  New items
                </button>
                <label className="relative inline-flex items-center">
                  <span className="sr-only">Sort dishes</span>
                  <SlidersHorizontal size={14} className="pointer-events-none absolute left-3.5 text-forest/60" aria-hidden="true" />
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="field-input !min-h-11 !w-auto !rounded-full !border-forest/15 !bg-white/70 !py-2 !pl-9 !pr-8 !text-base !font-bold text-forest sm:!text-xs"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
                {isFiltering && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex min-h-11 items-center px-1 text-xs font-bold uppercase tracking-wider text-gold-deep underline decoration-gold underline-offset-4 transition hover:text-forest"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="mt-8 flex flex-col items-center justify-center rounded-[1.6rem] border border-dashed border-forest/20 bg-cream-light px-6 py-16 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest/5 text-forest">
                  <Search size={24} aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-3xl text-forest">No dishes found</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/65">
                  We couldn&apos;t find a dish matching your search and filters. Try a different ingredient, dish name or clear
                  the filters to see the full menu.
                </p>
                <button type="button" onClick={clearFilters} className="btn btn-primary mt-6">
                  Clear filters
                </button>
              </div>
            ) : isGrouped ? (
              <div className="mt-8 space-y-12 sm:space-y-14">
                {grouped.map(({ category: cat, items }, index) => (
                  <MenuCategorySection key={cat.id} cat={cat} items={items} priority={index === 0} />
                ))}
              </div>
            ) : (
              <ProgressiveFilteredGrid key={filterKey} items={filtered} animate={animateResults} />
            )}

            <p className="mt-10 rounded-2xl border border-forest/10 bg-cream-light/70 px-5 py-4 text-xs leading-relaxed text-charcoal/60">
              Menu items, descriptions and prices are taken from the printed menu. Where no description is printed, none is
              shown. If you have an allergy or dietary requirement, please call us on{' '}
              <a href="tel:+441377272632" className="font-bold text-forest underline underline-offset-2">
                01377 272 632
              </a>{' '}
              before ordering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Leaf, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useDebouncedValue } from '../hooks/useDebounce';
import { prefersReducedMotion, useMediaQuery } from '../hooks/useMediaQuery';
import { ItemCard } from '../components/menu/ItemCard';
import { categories, categoryMap } from '../features/menu/data/categories';
import { menuItems } from '../features/menu/data/menuData';
import { selectFilteredMenu } from '../features/menu/menuSelectors';

const sortOptions = [
  { value: 'menu', label: 'Menu order' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A–Z' },
];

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

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 250);
  const [vegOnly, setVegOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [sort, setSort] = useState('menu');
  const resultsRef = useRef(null);
  const railRef = useRef(null);
  const chipRefs = useRef({});
  const compactSearch = useMediaQuery('(max-width: 639px)');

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

  const setCategory = (nextCategory) => {
    const next = new URLSearchParams(searchParams);
    if (nextCategory === 'all') next.delete('category');
    else next.set('category', nextCategory);
    setSearchParams(next, { replace: true });
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }, 60);
  };

  const clearFilters = () => {
    setQuery('');
    setVegOnly(false);
    setNewOnly(false);
    setSort('menu');
    setCategory('all');
  };

  const searching = query !== debouncedQuery;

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
        <div className="container-lux relative pb-5 pt-4 sm:py-16 lg:py-20">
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

          <div className="mt-4 max-w-2xl sm:mt-8">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <div className="icon-field relative">
              <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/60" aria-hidden="true" />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={compactSearch ? 'Search dishes or ingredients' : 'Search dishes, ingredients or item number…'}
                className={`field-input !rounded-full !border-cream/20 !bg-cream-light !py-3.5 !pl-12 !text-base shadow-xl placeholder:text-[0.82rem] min-[380px]:placeholder:text-[0.9rem] sm:!py-4 sm:placeholder:text-base ${
                  query ? '!pr-20 sm:!pr-24' : '!pr-4'
                }`}
                autoComplete="off"
                enterKeyHint="search"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="icon-hover absolute right-2 top-1/2 inline-flex min-h-11 -translate-y-1/2 items-center gap-1 rounded-full px-3 text-xs font-bold uppercase tracking-wider text-forest/70 transition hover:bg-forest/10 hover:text-forest active:scale-95"
                  aria-label="Clear search"
                >
                  <X size={14} aria-hidden="true" />
                  Clear
                </button>
              )}
            </div>
            <p className="mt-1.5 h-4 text-xs text-cream/55 sm:mt-2" aria-live="polite">
              {searching ? 'Searching…' : debouncedQuery.trim() ? `${filtered.length} ${filtered.length === 1 ? 'dish matches' : 'dishes match'} “${debouncedQuery.trim()}”` : ''}
            </p>
          </div>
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
        <div className="grid gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[260px_minmax(0,1fr)]">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="scroll-thin glass-light sticky top-[calc(var(--header-height)+1.25rem)] max-h-[calc(100svh-var(--header-height)-2.5rem)] overflow-y-auto rounded-[1.6rem] p-4">
              <p className="px-2 pb-2.5 pt-1.5 text-[0.64rem] font-bold uppercase tracking-[0.2em] text-gold-deep">Browse categories</p>
              <div className="rule-gold mb-2.5" aria-hidden="true" />
              <nav aria-label="Menu categories">
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  aria-pressed={category === 'all'}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-bold transition duration-300 ${
                    category === 'all'
                      ? 'bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_18px_-12px_rgba(7,81,61,0.8)]'
                      : 'text-charcoal/75 hover:bg-forest/[0.06] hover:text-forest'
                  }`}
                >
                  <span>All dishes</span>
                  <span className={`text-[0.68rem] font-extrabold tabular-nums ${category === 'all' ? 'text-gold-light' : 'text-charcoal/40'}`}>
                    {menuItems.length}
                  </span>
                </button>
                <ul className="mt-1 space-y-0.5">
                  {categories.map((cat) => {
                    const active = category === cat.id;
                    return (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => setCategory(cat.id)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition duration-300 ${
                            active
                              ? 'bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_10px_18px_-12px_rgba(7,81,61,0.8)]'
                              : 'text-charcoal/70 hover:bg-forest/[0.06] hover:text-forest'
                          }`}
                        >
                          <span>{cat.name}</span>
                          <span className={`text-[0.68rem] font-extrabold tabular-nums ${active ? 'text-gold-light' : 'text-charcoal/40'}`}>
                            {counts[cat.id] || 0}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <p className="mt-4 border-t border-forest/10 px-2 pt-3 text-[0.7rem] leading-relaxed text-charcoal/50">
                Dishes marked <strong className="font-bold text-forest">V</strong> are vegetarian, as printed on the menu.
                Please tell us about any allergies.
              </p>
            </div>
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
                {grouped.map(({ category: cat, items }) => (
                  <section key={cat.id} id={cat.id} className="menu-section-anchor content-auto" aria-labelledby={`cat-${cat.id}`}>
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex items-end gap-3.5">
                        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-[0.95rem] border border-gold/35 bg-gold/12 font-display text-[1.25rem] font-semibold leading-none text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:flex">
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
                    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                      {items.map((item) => (
                        <ItemCard key={item.id} item={item} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {filtered.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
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

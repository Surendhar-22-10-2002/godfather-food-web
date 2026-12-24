import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Search, X } from 'lucide-react';
import { ItemCard } from '../menu/ItemCard';
import { menuItems } from '../../features/menu/data/menuData';
import { site } from '../../features/menu/data/site';
import { selectFilteredMenu } from '../../features/menu/menuSelectors';
import { useDebouncedValue } from '../../hooks/useDebounce';

/**
 * Mobile home search + results. Kept separate from MobileHome so each
 * keystroke only re-renders this field (and, after the debounce, the result
 * grid) instead of the whole home screen. The parent is only told when the
 * search opens or closes so it can hide the browse sections.
 */
export function MobileHomeSearch({ onActiveChange }) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 250);
  const trimmedQuery = debouncedQuery.trim();
  const hasQuery = query.trim().length > 0;
  const isSearching = hasQuery && query !== debouncedQuery;

  useEffect(() => {
    onActiveChange(hasQuery);
  }, [hasQuery, onActiveChange]);

  const results = useMemo(
    () => (trimmedQuery ? selectFilteredMenu(menuItems, { query: trimmedQuery, sort: 'menu' }) : []),
    [trimmedQuery],
  );
  const shownResults = results.slice(0, 24);

  return (
    <>
      <section aria-label="Search the menu" className="container-lux pt-5">
        <div className="icon-field relative">
          <Search
            size={19}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest/55"
            aria-hidden="true"
          />
          <input
            id="app-home-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pizza, burgers, biryani..."
            aria-label="Search pizza, burgers, biryani"
            autoComplete="off"
            enterKeyHint="search"
            className={`field-input !min-h-[3.25rem] !rounded-full !border-forest/15 !bg-white !py-3.5 !pl-10 !text-base shadow-[0_14px_30px_-22px_rgba(7,81,61,0.55)] placeholder:font-medium placeholder:text-[0.92rem] sm:placeholder:text-base ${
              query ? '!pr-14' : '!pr-3'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="icon-hover absolute right-1.5 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-forest/5 text-forest transition hover:bg-forest/10 active:scale-95"
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-2 h-4 px-1 text-[0.72rem] font-semibold text-charcoal/50" aria-live="polite">
          {isSearching
            ? 'Searching the menu…'
            : trimmedQuery
              ? `${results.length} ${results.length === 1 ? 'dish matches' : 'dishes match'} “${trimmedQuery}”`
              : ''}
        </p>
      </section>

      {hasQuery && (
        <div className="container-lux pb-6 pt-2">
          {isSearching ? (
            <div className="space-y-3" aria-hidden="true">
              <div className="h-[104px] skeleton rounded-[1.35rem]" />
              <div className="h-[104px] skeleton rounded-[1.35rem]" />
              <div className="h-[104px] skeleton rounded-[1.35rem]" />
            </div>
          ) : results.length === 0 ? (
            <div className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-forest/20 bg-cream-light px-5 py-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest/5 text-forest">
                <Search size={24} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[1.85rem] font-semibold leading-none text-forest">No dishes found</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal/65">
                We couldn&apos;t find a dish matching “{trimmedQuery}”. Try a different dish, ingredient or number — or call
                us and we&apos;ll help.
              </p>
              <div className="mt-5 flex w-full flex-col gap-2.5 min-[380px]:flex-row min-[380px]:justify-center">
                <button type="button" onClick={() => setQuery('')} className="btn btn-primary btn-sm">
                  Clear search
                </button>
                <a href={site.phoneHref} className="btn btn-outline btn-sm">
                  <Phone size={14} aria-hidden="true" />
                  Call {site.phoneDisplay}
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="font-display text-[1.6rem] font-semibold leading-none text-forest">
                  {results.length} {results.length === 1 ? 'dish' : 'dishes'} found
                </h2>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex min-h-11 shrink-0 items-center px-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-gold-deep"
                >
                  Clear
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {shownResults.map((item) => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
              {results.length > shownResults.length && (
                <Link to="/menu" className="btn btn-outline mt-4 w-full">
                  See all {results.length} matches in Explore
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

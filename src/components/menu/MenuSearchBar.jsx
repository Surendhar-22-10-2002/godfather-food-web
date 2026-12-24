import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDebouncedValue } from '../../hooks/useDebounce';

/**
 * Menu search field. Owns the raw input value so keystrokes only re-render the
 * field itself; the page is notified once the 250 ms debounce settles.
 */
export function MenuSearchBar({ debouncedQuery, resultCount, onDebouncedChange, compact }) {
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query, 250);

  useEffect(() => {
    onDebouncedChange(debounced);
  }, [debounced, onDebouncedChange]);

  const searching = query !== debouncedQuery;

  return (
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
          placeholder={compact ? 'Search dishes or ingredients' : 'Search dishes, ingredients or item number…'}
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
        {searching
          ? 'Searching…'
          : debouncedQuery.trim()
            ? `${resultCount} ${resultCount === 1 ? 'dish matches' : 'dishes match'} “${debouncedQuery.trim()}”`
            : ''}
      </p>
    </div>
  );
}

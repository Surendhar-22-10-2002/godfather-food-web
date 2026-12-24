import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Leaf,
  MapPin,
  Phone,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { BrandLogo } from '../ui/BrandLogo';
import { Reveal } from '../ui/Reveal';
import { ItemCard } from '../menu/ItemCard';
import { OfferConfigModal } from '../offers/OfferConfigModal';
import { DeliverySelector } from '../layout/DeliverySelector';
import { addItem } from '../../features/cart/cartSlice';
import { getExtrasForItem } from '../../features/menu/data/customisations';
import { categoryMap } from '../../features/menu/data/categories';
import { deliveryAreas, MIN_ORDER_DELIVERY } from '../../features/menu/data/delivery';
import { featuredItemIds, menuItemMap, menuItems } from '../../features/menu/data/menuData';
import { dealMap, offerGroups } from '../../features/menu/data/offers';
import { getOpeningStatus, site } from '../../features/menu/data/site';
import { formatPrice, selectFilteredMenu } from '../../features/menu/menuSelectors';
import { useDebouncedValue } from '../../hooks/useDebounce';
import { useUIStore } from '../../stores/uiStore';

const FEATURED_CATEGORY_IDS = [
  'pizzas',
  'burgers',
  'kebabs',
  'pasta',
  'south-indian-curry',
  'dum-biryani',
  'desserts',
  'drinks',
];

const FEATURED_OFFER_IDS = ['offer-4', 'offer-1', 'offer-8', 'offer-3', 'offer-11', 'offer-14', 'munch-1', 'offer-6'];

const badgeClass = {
  NEW: 'badge-new',
  HOUSE: 'badge-house',
  BIGGEST: 'badge-biggest',
  'WEEKEND SPECIAL': 'badge-weekend',
  'TO SHARE': 'badge-share',
};

function getGreeting() {
  try {
    const now = new Date();
    if (Number.isNaN(now.getTime())) return 'Welcome';
    const hour = now.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  } catch {
    return 'Welcome';
  }
}

function dealLabel(deal) {
  if (deal.id === 'offer-14') return 'Offer 14 · Weekend only';
  if (deal.id.startsWith('munch')) return `Munch Box · ${deal.number}`;
  return `Offer ${deal.number}`;
}

function SectionHeader({ id, title, actionTo, actionLabel, light = false }) {
  return (
    <div className="mb-3.5 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <span
          className={`mb-2 block h-[3px] w-7 rounded-full ${light ? 'bg-gold-light/80' : 'bg-gold'}`}
          aria-hidden="true"
        />
        <h2
          id={id}
          className={`font-display text-[1.7rem] font-semibold leading-none tracking-[-0.01em] sm:text-[1.95rem] ${light ? 'text-cream-light' : 'text-forest'}`}
        >
          {title}
        </h2>
      </div>
      {actionTo && (
        <Link
          to={actionTo}
          className={`icon-hover inline-flex min-h-11 shrink-0 items-center gap-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] active:opacity-70 ${
            light ? 'text-gold-light' : 'text-gold-deep'
          }`}
        >
          {actionLabel}
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function PopularDishCard({ item }) {
  const dispatch = useDispatch();
  const openQuickView = useUIStore((s) => s.openQuickView);
  const notifyAdded = useUIStore((s) => s.notifyAdded);
  const [justAdded, setJustAdded] = useState(false);

  const canCustomise = getExtrasForItem(item, item.variants[0]).length > 0;
  const hasOptions = item.variants.length > 1 || canCustomise;
  const hasPriceRange = item.variants.length > 1 && new Set(item.variants.map((v) => v.price)).size > 1;

  const handleAdd = () => {
    if (hasOptions) {
      openQuickView(item.id);
      return;
    }
    const variant = item.variants[0];
    dispatch(addItem({ itemId: item.id, variantLabel: variant.label, quantity: 1 }));
    notifyAdded({ name: item.name, quantity: 1 });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article className="dish-card group flex w-[178px] shrink-0 snap-start flex-col p-2 min-[380px]:w-[190px] sm:w-[218px]">
      <button
        type="button"
        onClick={() => openQuickView(item.id)}
        className="media-frame relative block aspect-[16/11] w-full text-left"
        aria-label={`View ${item.name}`}
        tabIndex={-1}
      >
        <SmartImage
          src={item.image}
          alt=""
          className="absolute inset-0 h-full w-full"
          imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          sizes="(min-width: 640px) 218px, 190px"
        />
        <span
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-forest-deep/35 via-transparent to-transparent"
          aria-hidden="true"
        />
        {item.badges.length > 0 && (
          <span className="pointer-events-none absolute left-2 top-2 z-[2] flex flex-wrap gap-1">
            {item.badges.slice(0, 2).map((badge) => (
              <span key={badge} className={`badge !px-2 !py-1 !text-[0.58rem] ${badgeClass[badge] || 'badge-soft'}`}>
                {badge}
              </span>
            ))}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-3">
        <p className="truncate text-[0.56rem] font-bold uppercase tracking-[0.14em] text-gold-deep">
          #{item.id} · {item.categoryName}
        </p>
        <button
          type="button"
          onClick={() => openQuickView(item.id)}
          className="mt-1 line-clamp-2 text-left font-display text-[1.25rem] font-semibold leading-[1.05] text-forest transition-colors duration-300 group-hover:text-forest-soft"
        >
          {item.name}
        </button>
        <div className="mt-1.5 flex items-center gap-2">
          {item.vegetarian && (
            <span className="inline-flex items-center gap-1 rounded-full bg-forest/8 px-2 py-0.5 text-[0.58rem] font-extrabold uppercase tracking-[0.08em] text-forest">
              <Leaf size={10} aria-hidden="true" />
              Veg
            </span>
          )}
          {item.description ? (
            <p className="line-clamp-1 min-w-0 flex-1 text-[0.7rem] leading-snug text-charcoal/55">{item.description}</p>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
          <p className="whitespace-nowrap font-display text-[1.38rem] font-semibold leading-none text-forest">
            {hasPriceRange && <span className="mr-1 font-sans text-[0.58rem] font-bold uppercase tracking-wider text-charcoal/45">from</span>}
            {formatPrice(item.price)}
          </p>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={hasOptions ? `Choose options for ${item.name}` : `Add ${item.name} to cart`}
            className={`icon-hover inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 text-[0.7rem] font-extrabold uppercase tracking-[0.06em] transition duration-200 ease-[var(--ease-lux)] active:translate-y-px active:scale-[0.96] ${
              justAdded
                ? 'animate-btn-confirm border-gold-light/70 bg-gradient-to-b from-gold-light to-gold text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_10px_18px_-10px_rgba(168,134,75,0.9)]'
                : 'border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_18px_-10px_rgba(7,81,61,0.9)]'
            }`}
          >
            {hasOptions ? (
              <SlidersHorizontal size={13} aria-hidden="true" />
            ) : justAdded ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Plus size={15} aria-hidden="true" />
            )}
            {justAdded ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}

function MobileOfferCard({ deal, onBuild }) {
  return (
    <article className="offer-card group relative flex w-[250px] shrink-0 snap-start flex-col p-2 sm:w-[282px]">
      <div className="media-frame relative aspect-[16/10] w-full overflow-visible rounded-[1.15rem]">
        <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <SmartImage
            src={deal.image}
            alt={deal.title}
            className="absolute inset-0 h-full w-full"
            imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
            sizes="(min-width: 640px) 282px, 250px"
          />
          <span
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>
        <span className="absolute left-2.5 top-2.5 z-[2] badge badge-gold">{dealLabel(deal)}</span>
        <span className="price-chip depth-2 absolute -bottom-4 right-2.5 z-[3] px-3.5 py-1.5 font-display text-[1.3rem] font-semibold leading-none">
          {formatPrice(deal.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
        <h3 className="font-display text-[1.5rem] font-semibold leading-none text-forest">{deal.title}</h3>
        <div className="rule-gold mt-2.5" aria-hidden="true" />
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal/65">{deal.description}</p>
        <button type="button" className="btn btn-gold btn-sm mt-3.5 w-full" onClick={() => onBuild(deal.id)}>
          Build this deal
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

/**
 * Food-app style home screen for phones and tablets (< 1024px).
 * The desktop website home (Hero, editorial sections) is rendered separately
 * at lg+ so the desktop experience stays untouched.
 */
export function MobileHome() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 250);
  const [activeDealId, setActiveDealId] = useState(null);

  const greeting = getGreeting();
  const status = getOpeningStatus();

  const trimmedQuery = debouncedQuery.trim();
  const hasQuery = query.trim().length > 0;
  const isSearching = hasQuery && query !== debouncedQuery;

  const results = useMemo(
    () => (trimmedQuery ? selectFilteredMenu(menuItems, { query: trimmedQuery, sort: 'menu' }) : []),
    [trimmedQuery],
  );

  const counts = useMemo(
    () =>
      menuItems.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {}),
    [],
  );

  const featuredCategories = useMemo(
    () => FEATURED_CATEGORY_IDS.map((id) => categoryMap[id]).filter(Boolean),
    [],
  );
  const remainingCategories = useMemo(
    () => Object.values(categoryMap).filter((cat) => !FEATURED_CATEGORY_IDS.includes(cat.id)),
    [],
  );
  const popularDishes = useMemo(() => featuredItemIds.map((id) => menuItemMap[id]).filter(Boolean), []);
  const popularOffers = useMemo(() => FEATURED_OFFER_IDS.map((id) => dealMap[id]).filter(Boolean), []);

  const promo = dealMap['offer-3'];
  const promoGroup = offerGroups.find((group) => group.id === promo?.group);
  const shownResults = results.slice(0, 24);

  return (
    <div className="bg-cream pb-4">
      {/* A. Welcome header + B. Delivery / Collection selector */}
      <section className="surface-forest relative overflow-hidden rounded-b-[1.9rem]" aria-labelledby="app-welcome-heading">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-16 -top-24 h-56 w-56 rounded-full border border-gold/15"
          aria-hidden="true"
        />
        <div
          className="app-promo-glow pointer-events-none absolute -right-10 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full opacity-60 blur-2xl"
          aria-hidden="true"
        />
        <div className="container-lux relative pb-5 pt-4 sm:pb-6 sm:pt-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.22em] text-gold-light">{greeting}</p>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cream/15 bg-cream/10 px-2.5 py-1 text-[0.64rem] font-bold leading-none text-cream-light backdrop-blur-sm">
              <span
                className={`h-1.5 w-1.5 rounded-full ${status.isOpen ? 'bg-gold-light' : 'bg-cream/40'}`}
                aria-hidden="true"
              />
              {status.label}
            </span>
          </div>
          <h1
            id="app-welcome-heading"
            className="mt-2 font-display text-[2rem] font-semibold leading-[0.96] text-cream-light min-[380px]:text-[2.2rem] sm:text-[2.55rem]"
          >
            Welcome to The Godfather
          </h1>
          <p className="mt-2 max-w-md text-[0.82rem] leading-relaxed text-cream/70 sm:text-sm">
            {site.tagline} — cooked fresh to order in Driffield.
          </p>
          <div className="mt-4">
            <DeliverySelector />
          </div>
        </div>
      </section>

      {/* C. Prominent search */}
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

      {hasQuery ? (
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
      ) : (
        <div className="space-y-7 pb-2 pt-4 sm:space-y-9">
          {/* D. Promotional banner — real Offer 3 from the menu data */}
          {promo && (
            <Reveal as="section" aria-labelledby="app-promo-heading" className="container-lux" y={14} duration={0.5} amount={0.05}>
              <Link
                to={`/offers#${promo.id}`}
                className="icon-hover group relative block min-h-[236px] overflow-hidden rounded-[1.75rem] border border-gold/35 bg-forest-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.12),var(--shadow-card)] transition-transform duration-300 ease-[var(--ease-lux)] active:scale-[0.99] sm:min-h-[264px]"
              >
                <SmartImage
                  src="/images/hero/hero-feast.webp"
                  alt=""
                  className="absolute inset-0 h-full w-full"
                  imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.04]"
                  sizes="(min-width: 1024px) 1px, 100vw"
                  eager
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/82 to-forest-deep/10"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full border border-gold/25 sm:h-52 sm:w-52"
                  aria-hidden="true"
                />
                {/* Layered food cutouts for depth — static so the app shell stays light */}
                <div className="pointer-events-none absolute -right-3 top-2 w-24 rotate-[8deg] sm:-right-1 sm:top-3 sm:w-32" aria-hidden="true">
                  <SmartImage
                    src="/images/hero/hero-pizza.webp"
                    alt=""
                    className="aspect-[800/545] w-full"
                    imgClassName="drop-shadow-[0_18px_18px_rgba(0,0,0,0.55)]"
                    transparent
                    fit="contain"
                    sizes="(min-width: 640px) 128px, 96px"
                  />
                </div>
                <div className="pointer-events-none absolute -bottom-2 right-1 w-24 rotate-[5deg] sm:right-5 sm:w-28" aria-hidden="true">
                  <SmartImage
                    src="/images/hero/hero-wrap.webp"
                    alt=""
                    className="aspect-[800/786] w-full"
                    imgClassName="drop-shadow-[0_18px_18px_rgba(0,0,0,0.55)]"
                    transparent
                    fit="contain"
                    sizes="(min-width: 640px) 112px, 96px"
                  />
                </div>
                <div className="relative flex min-h-[236px] flex-col justify-between p-5 sm:min-h-[264px] sm:p-6">
                  <div className="flex items-center gap-2">
                    <span className="badge badge-new">Offer {promo.number}</span>
                    <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-cream/70">
                      {promoGroup?.title || 'Meal deal'}
                    </span>
                  </div>
                  <div className="max-w-[74%] sm:max-w-[62%]">
                    <h2
                      id="app-promo-heading"
                      className="font-display text-[2rem] font-semibold leading-[0.95] text-cream-light sm:text-[2.5rem]"
                    >
                      {promo.title}
                    </h2>
                    <p className="mt-1.5 text-[0.78rem] leading-snug text-cream/75 sm:text-sm">{promo.description}</p>
                    <div className="mt-3.5 flex flex-wrap items-center gap-3">
                      <span className="font-display text-[1.9rem] font-semibold leading-none text-gold-light">
                        {formatPrice(promo.price)}
                      </span>
                      <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-gold px-4 text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-charcoal">
                        View deal
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {/* E. Food categories — horizontal shortcuts to real menu categories */}
          <Reveal as="section" aria-labelledby="app-categories-heading" y={14} duration={0.5} amount={0.03}>
            <div className="container-lux">
              <SectionHeader id="app-categories-heading" title="What are you craving?" actionTo="/menu" actionLabel="Full menu" />
            </div>
            <div className="chip-scroll -mt-1 flex snap-x gap-3 overflow-x-auto px-5 pb-2 pt-1 min-[768px]:px-8">
              {featuredCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="group flex w-[100px] shrink-0 snap-start flex-col items-center text-center transition-transform duration-200 active:scale-[0.97] min-[380px]:w-[112px] sm:w-[132px]"
                >
                  <span className="block w-full rounded-[1.3rem] border border-forest/10 bg-cream-light p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_26px_-22px_rgba(37,37,31,0.55)] transition-[border-color,box-shadow] duration-300 group-hover:border-gold/55 group-hover:shadow-[0_22px_34px_-22px_rgba(7,81,61,0.55)]">
                    <span className="media-frame relative block aspect-square w-full overflow-hidden rounded-[1.02rem]">
                      <SmartImage
                        src={cat.image}
                        alt=""
                        className="absolute inset-0 h-full w-full"
                        imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
                        sizes="(min-width: 640px) 132px, 112px"
                      />
                      <span
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute left-1.5 top-1.5 rounded-full border border-white/25 bg-forest-deep/60 px-2 py-0.5 text-[0.55rem] font-extrabold leading-none text-gold-light backdrop-blur-sm">
                        {counts[cat.id] || 0}
                      </span>
                    </span>
                  </span>
                  <span className="mt-2 text-[0.8rem] font-extrabold leading-tight text-forest">{cat.name}</span>
                  <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-charcoal/45">dishes</span>
                </Link>
              ))}
            </div>
          </Reveal>

          {/* F. Popular dishes — real menu items with quick add / options */}
          <Reveal as="section" aria-labelledby="app-popular-heading" y={14} duration={0.5} amount={0.03}>
            <div className="container-lux">
              <SectionHeader id="app-popular-heading" title="Popular dishes" actionTo="/menu" actionLabel="See all" />
            </div>
            <div className="chip-scroll -mt-1 flex snap-x gap-3 overflow-x-auto px-5 pb-2 pt-1 min-[768px]:px-8">
              {popularDishes.map((item) => (
                <PopularDishCard key={item.id} item={item} />
              ))}
            </div>
          </Reveal>

          {/* G. Special offers — real deals in compact horizontal cards */}
          <Reveal
            as="section"
            aria-labelledby="app-offers-heading"
            className="surface-forest relative overflow-hidden py-6 sm:py-8"
            y={14}
            duration={0.5}
            amount={0.03}
          >
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-20 top-6 h-52 w-52 rounded-full border border-gold/15"
              aria-hidden="true"
            />
            <div
              className="app-promo-glow pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full opacity-60 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="container-lux">
                <SectionHeader
                  id="app-offers-heading"
                  title="Special offers"
                  actionTo="/offers"
                  actionLabel="All offers"
                  light
                />
              </div>
              <div className="chip-scroll -mt-1 flex snap-x gap-3 overflow-x-auto px-5 pb-2 pt-1 min-[768px]:px-8">
                {popularOffers.map((deal) => (
                  <MobileOfferCard key={deal.id} deal={deal} onBuild={setActiveDealId} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* H. More to explore — remaining categories + restaurant information */}
          <Reveal as="section" aria-labelledby="app-more-heading" className="container-lux" y={14} duration={0.5} amount={0.03}>
            <SectionHeader id="app-more-heading" title="More to explore" actionTo="/menu" actionLabel="All categories" />
            <div className="grid grid-cols-2 gap-2 min-[480px]:grid-cols-3">
              {remainingCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/menu?category=${cat.id}`}
                  className="icon-hover card-lift flex min-h-12 items-center justify-between gap-2 rounded-[1.05rem] border border-forest/10 bg-cream-light px-3 py-2.5 text-[0.78rem] font-bold text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_22px_-20px_rgba(37,37,31,0.5)] hover:border-gold/55 active:scale-[0.98]"
                >
                  <span className="min-w-0 leading-[1.15]">{cat.name}</span>
                  <span className="flex shrink-0 items-center gap-1 text-[0.64rem] font-extrabold tabular-nums text-charcoal/40">
                    <span className="rounded-full bg-gold/15 px-1.5 py-0.5 text-gold-deep">{counts[cat.id] || 0}</span>
                    <ChevronRight size={13} className="text-gold-deep" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="info-card relative mt-5 overflow-hidden p-0">
              <div className="ambient-gold pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
              <div className="relative flex items-center gap-3 border-b border-forest/10 bg-cream/55 px-4 py-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[0.95rem] border border-gold/50 bg-gradient-to-b from-forest-soft to-forest-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_18px_-12px_rgba(7,81,61,0.8)]">
                  <BrandLogo sizes="44px" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[1.35rem] font-semibold leading-none text-forest">The Godfather Food</p>
                  <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                    Driffield · Est. 2010
                  </p>
                </div>
                <span className={`badge ${status.isOpen ? 'badge-house' : 'badge-soft'}`}>{status.label}</span>
              </div>
              <div className="relative space-y-3 px-4 py-4 text-sm">
                <p className="flex items-start gap-2.5 text-charcoal/75">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span>{site.address}</span>
                </p>
                <div className="flex items-start gap-2.5 text-charcoal/75">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div className="space-y-0.5 text-[0.82rem]">
                    {site.hours.map((h) => (
                      <p key={h.label}>
                        <strong className="font-bold text-forest">{h.days}:</strong> {h.opens} – {h.closes}
                      </p>
                    ))}
                  </div>
                </div>
                <a href={site.phoneHref} className="icon-hover flex min-h-11 items-center gap-2.5 font-bold text-forest">
                  <Phone size={16} className="shrink-0 text-gold-deep" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <p className="text-xs leading-relaxed text-charcoal/55">
                  Delivery minimum {formatPrice(MIN_ORDER_DELIVERY)} · Charges from {formatPrice(deliveryAreas[0].charge)} in
                  Driffield. Complimentary vouchers are on request only and not available with meal deals.
                </p>
              </div>
              <div className="relative grid grid-cols-2 gap-2.5 border-t border-forest/10 px-4 py-4">
                <Link to="/about" className="btn btn-outline btn-sm">
                  Our story
                </Link>
                <Link to="/contact" className="btn btn-outline btn-sm">
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      )}

      <OfferConfigModal dealId={activeDealId} onClose={() => setActiveDealId(null)} />
    </div>
  );
}

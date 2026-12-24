import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Check, Leaf, Plus, SlidersHorizontal } from 'lucide-react';
import { addItem } from '../../features/cart/cartSlice';
import { getExtrasForItem } from '../../features/menu/data/customisations';
import { formatPrice, getVariantLabel } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';
import { SmartImage } from '../ui/SmartImage';

const badgeClass = {
  NEW: 'badge-new',
  HOUSE: 'badge-house',
  BIGGEST: 'badge-biggest',
  'WEEKEND SPECIAL': 'badge-weekend',
  'TO SHARE': 'badge-share',
};

function ItemBadges({ item }) {
  return (
    <>
      {item.badges.map((badge) => (
        <span key={badge} className={`badge ${badgeClass[badge] || 'badge-soft'}`}>
          {badge}
        </span>
      ))}
      {item.vegetarian && (
        <span className="badge badge-veg" title="Vegetarian">
          <Leaf size={10} aria-hidden="true" />V
        </span>
      )}
    </>
  );
}

/**
 * Menu card. On phones it is a scannable horizontal row (image left, details
 * middle, price + action right) so all 213 dishes stay easy to browse; from
 * 640px up it becomes the editorial image-top card with hover lift.
 */
export function ItemCard({ item }) {
  const dispatch = useDispatch();
  const openQuickView = useUIStore((s) => s.openQuickView);
  const notifyAdded = useUIStore((s) => s.notifyAdded);
  const [added, setAdded] = useState(false);

  const canCustomise = getExtrasForItem(item, item.variants[0]).length > 0;
  const hasOptions = item.variants.length > 1 || canCustomise;
  const hasPriceRange = item.variants.length > 1 && new Set(item.variants.map((v) => v.price)).size > 1;
  const hasBadges = item.badges.length > 0 || item.vegetarian;

  const handleQuickAdd = () => {
    const variant = item.variants[0];
    dispatch(addItem({ itemId: item.id, variantLabel: variant.label, quantity: 1 }));
    notifyAdded({ name: item.name, quantity: 1 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="dish-card group relative flex h-full gap-3 p-3 sm:flex-col sm:gap-0 sm:p-2.5">
      {/* Framed, medium-ratio dish photo (inset like a plated product rather than an edge-to-edge banner) */}
      <button
        type="button"
        onClick={() => openQuickView(item.id)}
        className="media-frame relative w-[92px] shrink-0 self-stretch rounded-[1.05rem] text-left min-[400px]:w-[104px] sm:aspect-[16/10] sm:w-full sm:self-auto sm:rounded-[1.12rem]"
        aria-label={`View details and customise ${item.name}`}
        tabIndex={-1}
      >
        <SmartImage
          src={item.image}
          alt=""
          className="absolute inset-0 h-full w-full"
          imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 104px"
        />
        <span
          className="pointer-events-none absolute inset-0 z-[1] hidden bg-gradient-to-t from-forest-deep/60 via-forest-deep/5 to-transparent opacity-70 transition-opacity duration-500 sm:block group-hover:opacity-95"
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute bottom-3 left-3.5 z-[3] hidden translate-y-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-cream-light opacity-0 transition-all duration-500 sm:block group-hover:translate-y-0 group-hover:opacity-100">
          View &amp; customise
        </span>
      </button>

      {/* Badges float over the framed photo on tablet/desktop */}
      <div className="pointer-events-none absolute left-5 top-5 z-[4] hidden max-w-[72%] flex-wrap gap-1.5 sm:flex" aria-hidden="true">
        <ItemBadges item={item} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col sm:px-2.5 sm:pb-3 sm:pt-4">
        <p className="truncate text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gold-deep sm:text-[0.62rem]">
          #{item.id} · {item.categoryName}
        </p>
        <button
          type="button"
          onClick={() => openQuickView(item.id)}
          className="mt-1 text-left font-display text-[1.28rem] font-semibold leading-[1.05] text-forest transition-colors duration-300 min-[400px]:text-[1.4rem] sm:mt-1.5 sm:text-[1.55rem] sm:leading-[1.02] group-hover:text-gold-deep hover:text-gold-deep"
        >
          {item.name}
        </button>

        {hasBadges && (
          <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
            <ItemBadges item={item} />
          </div>
        )}

        {item.description ? (
          <p className="mt-1.5 line-clamp-2 text-[0.78rem] leading-relaxed text-charcoal/65 sm:mt-2 sm:line-clamp-3 sm:text-[0.82rem]">
            {item.description}
          </p>
        ) : item.needsVerification ? (
          <p className="mt-1.5 line-clamp-2 text-[0.74rem] italic leading-relaxed text-charcoal/45 sm:mt-2 sm:line-clamp-none sm:text-[0.78rem]">
            Description not listed on the printed menu — please ask when ordering.
          </p>
        ) : null}

        <div className="mt-auto pt-2.5 sm:pt-4">
          <p className="mb-0 hidden items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-charcoal/45 sm:flex sm:text-[0.62rem]">
            <span className="h-[2px] w-5 shrink-0 rounded-full bg-gold/70" aria-hidden="true" />
            <span className="truncate">
              {item.variants.length > 1
                ? getVariantLabel(item, item.variants[0]) + ' – ' + getVariantLabel(item, item.variants[item.variants.length - 1])
                : 'Price'}
            </span>
          </p>
        <div className="flex items-center justify-between gap-2 sm:mt-1.5 sm:items-end sm:gap-3">
          <div className="min-w-0">
            <p className="whitespace-nowrap font-display text-[1.32rem] font-semibold leading-none text-forest sm:text-[1.65rem]">
              {hasPriceRange && (
                <span className="mr-1 hidden font-sans text-[0.66rem] font-bold uppercase tracking-wider text-charcoal/50 sm:inline">
                  from
                </span>
              )}
              {formatPrice(item.price)}
            </p>
          </div>

          {hasOptions ? (
            <button
              type="button"
              onClick={() => openQuickView(item.id)}
              className="btn btn-primary btn-sm shrink-0 !px-3 sm:!px-3.5"
              aria-label={`Choose options for ${item.name}`}
            >
              <SlidersHorizontal size={14} className="hidden min-[380px]:block" aria-hidden="true" />
              Options
            </button>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`btn btn-sm shrink-0 !px-3 transition-colors duration-300 sm:!px-3.5 ${
                added ? 'btn-gold animate-btn-confirm' : 'btn-primary'
              }`}
              aria-label={`Add ${item.name} to basket`}
            >
              {added ? <Check size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
              {added ? 'Added' : 'Add'}
            </button>
          )}
        </div>
        </div>
      </div>
    </article>
  );
}

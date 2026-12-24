import { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Leaf, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SmartImage } from '../ui/SmartImage';
import { addItem } from '../../features/cart/cartSlice';
import { flyToCart } from '../../features/cart/flyToCart';
import { getExtrasForItem } from '../../features/menu/data/customisations';
import { menuItemMap } from '../../features/menu/data/menuData';
import { formatPrice, getVariantLabel } from '../../features/menu/menuSelectors';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useUIStore } from '../../stores/uiStore';

const badgeClass = {
  NEW: 'badge-new',
  HOUSE: 'badge-house',
  BIGGEST: 'badge-biggest',
  'WEEKEND SPECIAL': 'badge-weekend',
  'TO SHARE': 'badge-share',
};

function CustomiseForm({ item, onClose }) {
  const dispatch = useDispatch();
  const openCart = useUIStore((s) => s.openCart);
  const notifyAdded = useUIStore((s) => s.notifyAdded);
  const pulseCart = useUIStore((s) => s.pulseCart);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const imageFrameRef = useRef(null);
  const [variant, setVariant] = useState(item.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [extraKeys, setExtraKeys] = useState([]);

  const availableExtras = getExtrasForItem(item, variant);
  const selectedExtras = availableExtras.filter((extra) => extraKeys.includes(extra.key));
  const extrasTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  const unitPrice = Math.round((variant.price + extrasTotal) * 100) / 100;
  const total = Math.round(unitPrice * quantity * 100) / 100;

  const toggleExtra = (key) => {
    setExtraKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const handleAdd = () => {
    const selections = note.trim() ? [{ key: 'note', label: 'Kitchen note', value: note.trim(), text: note.trim() }] : [];
    const result = dispatch(
      addItem({
        itemId: item.id,
        variantLabel: variant.label,
        quantity,
        selections,
        extras: selectedExtras,
      }),
    );
    // Only fly the dish photo once the item is genuinely in the basket, and
    // capture the modal image before the dialog closes.
    if (result?.payload) {
      flyToCart({ sourceEl: imageFrameRef.current, onArrive: pulseCart });
    }
    onClose();
    if (isDesktop) {
      // Desktop website keeps its basket drawer; the app shell gets the compact
      // confirmation bar instead of an extra drawer on top of the sheet.
      openCart();
    } else {
      notifyAdded({ name: item.name, quantity });
    }
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[220px_1fr] sm:gap-6">
        <div
          ref={imageFrameRef}
          className="media-frame relative aspect-[16/10] w-full self-start rounded-[1.2rem] border border-forest/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_38px_-26px_rgba(7,81,61,0.6)] sm:aspect-[4/3]"
        >
          <SmartImage
            src={item.image}
            alt={item.name}
            className="absolute inset-0 h-full w-full"
            sizes="(min-width: 640px) 220px, 100vw"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,rgba(255,255,255,0.28),transparent_55%)]"
            aria-hidden="true"
          />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5">
            {item.badges.map((badge) => (
              <span key={badge} className={`badge ${badgeClass[badge] || 'badge-soft'}`}>
                {badge}
              </span>
            ))}
            {item.vegetarian && (
              <span className="badge badge-veg">
                <Leaf size={10} aria-hidden="true" /> Vegetarian
              </span>
            )}
          </div>
          <p className="mt-3 hidden text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-deep sm:block">
            #{item.id} · {item.categoryName}
          </p>
          <h3 className="mt-1 hidden font-display text-[2rem] font-semibold leading-[1.02] text-forest sm:block">{item.name}</h3>
          {item.description ? (
            <p className="mt-3 text-[0.9rem] leading-relaxed text-charcoal/70 sm:mt-2 sm:text-sm">{item.description}</p>
          ) : (
            <p className="mt-3 text-[0.9rem] italic leading-relaxed text-charcoal/50 sm:mt-2 sm:text-sm">
              {item.needsVerification
                ? 'Description not listed on the printed menu — please ask us to confirm details when ordering.'
                : 'No description is listed on the printed menu for this item.'}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-charcoal/50 sm:mt-4">
            Please tell us about any allergies or dietary requirements. Full allergen information is available on request.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-6 sm:mt-7">
        <fieldset>
          <legend className="field-label">{item.variants.length > 1 ? 'Choose your size or option' : 'Portion'}</legend>
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap">
            {item.variants.map((v) => {
              const active = v.label === variant.label;
              return (
                <button
                  key={v.label ?? 'single'}
                  type="button"
                  onClick={() => setVariant(v)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[3.25rem] min-w-0 flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[var(--ease-lux)] active:scale-[0.975] sm:min-h-0 sm:min-w-[7.5rem] sm:rounded-2xl sm:px-4 sm:py-3 ${
                    active
                      ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_30px_-16px_rgba(7,81,61,0.85)] ring-1 ring-gold/50'
                      : 'border-forest/15 bg-white/70 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold/60 hover:bg-white'
                  }`}
                >
                  <span
                    className={`text-[0.64rem] font-bold uppercase leading-snug tracking-[0.12em] ${
                      active ? 'text-gold-light' : 'text-charcoal/50'
                    }`}
                  >
                    {v.label ? getVariantLabel(item, v) : 'Standard'}
                  </span>
                  <span className="mt-1 text-base font-extrabold tabular-nums">{formatPrice(v.price)}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {availableExtras.length > 0 && (
          <fieldset>
            <legend className="field-label">
              {item.category === 'pizzas' ? 'Optional extras' : 'Make Your Bite — extra toppings'}
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {availableExtras.map((extra) => {
                const checked = extraKeys.includes(extra.key);
                return (
                  <label
                    key={extra.key}
                    className={`flex min-h-[3rem] cursor-pointer items-start gap-3 rounded-[1rem] border px-3.5 py-3 transition duration-300 ${
                      checked
                        ? 'border-forest/70 bg-gradient-to-br from-gold/14 via-white/70 to-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_22px_-20px_rgba(7,81,61,0.45)]'
                        : 'border-forest/10 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-gold/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#07513D] sm:mt-1 sm:h-4 sm:w-4"
                      checked={checked}
                      onChange={() => toggleExtra(extra.key)}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2 text-sm font-bold text-forest">
                        <span>{extra.name}</span>
                        <span className="shrink-0 tabular-nums">+{formatPrice(extra.price)}</span>
                      </span>
                      {extra.description && (
                        <span className="mt-0.5 block text-[0.72rem] leading-snug text-charcoal/55">{extra.description}</span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
          <fieldset>
            <legend className="field-label">Quantity</legend>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white/85 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_26px_-20px_rgba(7,81,61,0.6)]">
              <button
                type="button"
                className="icon-hover flex h-11 w-11 items-center justify-center rounded-full text-forest transition-[transform,background-color] duration-200 hover:bg-forest/8 active:scale-90 disabled:opacity-35 disabled:hover:bg-transparent sm:h-9 sm:w-9"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="min-w-8 text-center text-base font-extrabold tabular-nums text-charcoal" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                className="icon-hover flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_18px_-10px_rgba(7,81,61,0.9)] transition duration-200 active:scale-90 disabled:opacity-35 sm:h-9 sm:w-9"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                disabled={quantity >= 20}
                aria-label="Increase quantity"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </fieldset>

          <div>
            <label htmlFor="kitchen-note" className="field-label">
              Kitchen note <span className="font-medium normal-case tracking-normal text-charcoal/45">(optional)</span>
            </label>
            <textarea
              id="kitchen-note"
              className="field-input min-h-[88px] resize-y"
              maxLength={180}
              placeholder="e.g. no onions, extra garlic sauce, Pepsi for the can…"
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
            <p className="field-hint">Kitchen notes are requests and may not always be possible. For allergies, please call us.</p>
          </div>
        </div>
      </div>

      {/* Action bar: pinned to the bottom of the sheet/modal at every breakpoint so the price and Add button never leave view */}
      <div className="sticky bottom-0 z-10 -mx-5 -mb-5 mt-6 flex flex-col gap-3 border-t border-gold/25 bg-cream-light/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 shadow-[0_-14px_26px_-22px_rgba(7,81,61,0.45)] backdrop-blur-md min-[360px]:flex-row min-[360px]:items-center min-[360px]:justify-between sm:-mx-7 sm:-mb-6 sm:px-7 sm:pb-4 sm:pt-4">
        <div className="shrink-0">
          <p className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-charcoal/50">
            {quantity} × {formatPrice(unitPrice)}
          </p>
          <p className="font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">{formatPrice(total)}</p>
        </div>
        <button type="button" className="btn btn-primary btn-lg w-full min-[360px]:w-auto min-[360px]:flex-1 sm:flex-none" onClick={handleAdd}>
          <ShoppingBag size={17} aria-hidden="true" />
          Add to basket
        </button>
      </div>
    </div>
  );
}

export function ItemCustomizeModal() {
  const itemId = useUIStore((s) => s.quickViewItemId);
  const closeQuickView = useUIStore((s) => s.closeQuickView);
  const item = itemId ? menuItemMap[itemId] : null;

  return (
    <Modal
      open={Boolean(item)}
      onClose={closeQuickView}
      title={item ? item.name : 'Menu item'}
      eyebrow={item ? `#${item.id} · ${item.categoryName}` : ''}
      size="lg"
    >
      {item && <CustomiseForm key={item.id} item={item} onClose={closeQuickView} />}
    </Modal>
  );
}

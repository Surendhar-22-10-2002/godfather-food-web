import { useEffect, useId, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { CalendarClock, Check, ShoppingBag, Ticket, X } from 'lucide-react';
import { SelectMenu } from '../ui/SelectMenu';
import { SmartImage } from '../ui/SmartImage';
import { addDeal } from '../../features/cart/cartSlice';
import { getDealOptions } from '../../features/menu/data/offers';
import { formatPrice } from '../../features/menu/menuSelectors';
import { prefersReducedMotion, useMediaQuery } from '../../hooks/useMediaQuery';
import { useUIStore } from '../../stores/uiStore';

function dealEyebrow(deal) {
  if (deal.id === 'offer-14') return 'Offer 14 · Weekend Only';
  if (deal.id.startsWith('munch')) return `Munch Box Deal · ${deal.number}`;
  return `Offer ${deal.number}`;
}

function DealBuilder({ deal, onClose }) {
  const dispatch = useDispatch();
  const openCart = useUIStore((s) => s.openCart);
  const notifyAdded = useUIStore((s) => s.notifyAdded);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const panelRef = useRef(null);
  const headingId = useId();
  const [selections, setSelections] = useState(() =>
    Object.fromEntries(deal.steps.map((step) => [step.key, Array(step.count).fill('')])),
  );

  const complete = deal.steps.every((step) => (selections[step.key] || []).every((value) => value !== ''));

  // Bring the inline builder into view and move keyboard focus to it when a
  // deal is picked, so it is clear the configurator opened on the page itself.
  useEffect(() => {
    const node = panelRef.current;
    if (!node) return undefined;
    const raf = requestAnimationFrame(() => {
      node.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
      node.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(raf);
  }, [deal.id]);

  const handleChange = (stepKey, index, value) => {
    setSelections((prev) => {
      const next = [...(prev[stepKey] || [])];
      next[index] = value;
      return { ...prev, [stepKey]: next };
    });
  };

  const handleAdd = () => {
    if (!complete) return;
    const payload = Object.fromEntries(
      deal.steps.map((step) => [step.key, (selections[step.key] || []).map((value) => Number(value))]),
    );
    dispatch(addDeal({ dealId: deal.id, selections: payload }));
    onClose();
    if (isDesktop) {
      openCart();
    } else {
      notifyAdded({ name: deal.title, quantity: 1 });
    }
  };

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby={headingId}
      className="deal-builder deal-builder-enter relative overflow-hidden rounded-[1.6rem] border border-gold/50 bg-cream-light shadow-[0_34px_70px_-44px_rgba(4,57,43,0.8)]"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <div className="deal-builder-band relative flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-gold/45 bg-gradient-to-r from-forest-deep via-forest to-forest-deep px-5 py-4 text-cream-light sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <span className="deal-builder-stamp flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.75rem] text-gold-light">
            <Ticket size={17} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-gold-light">
              {dealEyebrow(deal)} · Deal builder
            </p>
            <h3 id={headingId} className="mt-1 font-display text-[1.55rem] font-semibold leading-none text-cream-light sm:text-[1.85rem]">
              {deal.title}
            </h3>
          </div>
        </div>
        <button type="button" className="deal-builder-close" onClick={onClose} aria-label="Close deal builder">
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-5 p-5 sm:gap-6 sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-9">
        <div className="min-w-0">
          <div className="media-frame relative aspect-[16/10] w-full overflow-hidden rounded-[1.2rem] border border-gold/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_38px_-26px_rgba(7,81,61,0.55)]">
            <SmartImage
              src={deal.image}
              alt={deal.title}
              className="absolute inset-0 h-full w-full"
              sizes="(min-width: 1024px) 420px, 100vw"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="badge badge-house">{dealEyebrow(deal)}</span>
            {deal.weekendOnly && (
              <span className="badge badge-weekend">
                <CalendarClock size={11} aria-hidden="true" />
                Fri – Sun only
              </span>
            )}
          </div>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-charcoal/75 sm:text-sm">{deal.description}</p>
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {deal.includes.map((line) => (
              <span
                key={line}
                className="inline-flex items-center gap-1 rounded-full border border-forest/10 bg-forest/[0.045] px-2.5 py-1 text-[0.7rem] font-semibold text-forest"
              >
                <Check size={11} className="text-gold-deep" aria-hidden="true" />
                {line}
              </span>
            ))}
          </div>
          {deal.weekendOnly && (
            <p className="mt-4 rounded-[0.95rem] border border-gold/40 bg-gradient-to-br from-gold/20 to-gold/8 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal/75">
              Friday to Sunday only — limited pots each night, pre-order recommended. Our team will confirm availability with your
              order.
            </p>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h4 className="font-display text-[1.6rem] font-semibold leading-none text-forest sm:text-2xl">Build your deal</h4>
            <span className="rule-gold !mt-0 flex-1" aria-hidden="true" />
          </div>
          <div className="mt-4 space-y-3.5">
            {deal.steps.map((step) => (
              <div
                key={step.key}
                className="rounded-[1.15rem] border border-forest/10 bg-white/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
              >
                <p className="field-label !mb-2.5">{step.label}</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {Array.from({ length: step.count }).map((_, index) => {
                    const id = `${deal.id}-${step.key}-${index}`;
                    const labelId = `${id}-label`;
                    const value = selections[step.key]?.[index] ?? '';
                    return (
                      <div key={id} className={step.count === 1 ? 'sm:col-span-2' : ''}>
                        {step.count > 1 ? (
                          <p id={labelId} className="mb-1 text-[0.7rem] font-semibold text-charcoal/55">
                            {step.label} — choice {index + 1}
                          </p>
                        ) : null}
                        <SelectMenu
                          id={id}
                          value={value}
                          onChange={(nextValue) => handleChange(step.key, index, nextValue)}
                          options={getDealOptions(step).map((option) => ({
                            value: String(option.value),
                            label: option.label,
                          }))}
                          placeholder="Select an option…"
                          label={step.count > 1 ? undefined : step.label}
                          labelledBy={step.count > 1 ? labelId : undefined}
                          menuMinWidth={280}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 rounded-[1.2rem] border border-gold/40 bg-gradient-to-br from-cream via-cream-light to-cream-deep p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_30px_-26px_rgba(7,81,61,0.55)] min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
            <div className="min-w-0 shrink-0">
              <p className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-charcoal/50">Deal price</p>
              <p className="font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">{formatPrice(deal.price)}</p>
              {!complete && (
                <p className="mt-1 text-xs font-semibold text-charcoal/55" aria-live="polite">
                  Choose every option above to add this deal.
                </p>
              )}
            </div>
            <button
              type="button"
              className="btn btn-primary btn-lg w-full min-[420px]:w-auto min-[420px]:flex-1 sm:flex-none"
              onClick={handleAdd}
              disabled={!complete}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              Add deal to basket
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * In-page meal-deal configurator. Unlike a popup, it opens inline inside the
 * page flow directly beneath the offer cards that launched it, so the visitor
 * never loses their place on the page.
 */
export function OfferConfigPanel({ deal, onClose }) {
  if (!deal) return null;
  return <DealBuilder key={deal.id} deal={deal} onClose={onClose} />;
}

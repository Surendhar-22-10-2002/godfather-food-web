import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { CalendarClock, Check, ShoppingBag } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { SmartImage } from '../ui/SmartImage';
import { addDeal } from '../../features/cart/cartSlice';
import { dealMap, getDealOptions } from '../../features/menu/data/offers';
import { formatPrice } from '../../features/menu/menuSelectors';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useUIStore } from '../../stores/uiStore';

function DealForm({ deal, onClose }) {
  const dispatch = useDispatch();
  const openCart = useUIStore((s) => s.openCart);
  const notifyAdded = useUIStore((s) => s.notifyAdded);
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [selections, setSelections] = useState(() =>
    Object.fromEntries(deal.steps.map((step) => [step.key, Array(step.count).fill('')])),
  );

  const complete = deal.steps.every((step) =>
    (selections[step.key] || []).every((value) => value !== ''),
  );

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

  const dealLabel =
    deal.id === 'offer-14'
      ? 'Offer 14 · Weekend Only'
      : deal.id.startsWith('munch')
        ? `Munch Box Deal · ${deal.number}`
        : `Offer ${deal.number}`;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[200px_1fr] sm:gap-6">
        <div className="media-frame relative aspect-[16/10] w-full self-start rounded-[1.2rem] border border-gold/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_20px_38px_-26px_rgba(7,81,61,0.6)] sm:aspect-[4/3]">
          <SmartImage
            src={deal.image}
            alt={deal.title}
            className="absolute inset-0 h-full w-full"
            sizes="(min-width: 640px) 200px, 100vw"
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-house">{dealLabel}</span>
            {deal.weekendOnly && (
              <span className="badge badge-weekend">
                <CalendarClock size={11} aria-hidden="true" />
                Fri – Sun only
              </span>
            )}
          </div>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-charcoal/75 sm:text-sm">{deal.description}</p>
          <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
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
      </div>

      <div className="mt-6 space-y-3.5 sm:mt-7 sm:space-y-4">
        <div className="flex items-center gap-3">
          <h3 className="font-display text-[1.65rem] font-semibold leading-none text-forest sm:text-2xl">Build your deal</h3>
          <span className="rule-gold !mt-0 flex-1" aria-hidden="true" />
        </div>
        {deal.steps.map((step) => (
          <div key={step.key} className="rounded-[1.15rem] border border-forest/10 bg-white/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
            <p className="field-label !mb-2.5">{step.label}</p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {Array.from({ length: step.count }).map((_, index) => {
                const id = `${deal.id}-${step.key}-${index}`;
                const value = selections[step.key]?.[index] ?? '';
                return (
                  <label key={id} htmlFor={id} className={step.count === 1 ? 'sm:col-span-2' : ''}>
                    {step.count > 1 ? (
                      <span className="mb-1 block text-[0.7rem] font-semibold text-charcoal/55">
                        {step.label} — choice {index + 1}
                      </span>
                    ) : (
                      <span className="sr-only">{step.label}</span>
                    )}
                    <select
                      id={id}
                      className="field-input !py-2.5"
                      value={value}
                      onChange={(event) => handleChange(step.key, index, event.target.value)}
                    >
                      <option value="">Select an option…</option>
                      {getDealOptions(step).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Action bar: pinned to the bottom of the sheet/modal at every breakpoint so the deal price and button never leave view */}
      <div className="sticky bottom-0 z-10 -mx-5 -mb-5 mt-6 flex flex-col gap-3 border-t border-gold/25 bg-cream-light/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 shadow-[0_-14px_26px_-22px_rgba(7,81,61,0.45)] backdrop-blur-md min-[360px]:flex-row min-[360px]:items-center min-[360px]:justify-between sm:-mx-7 sm:-mb-6 sm:px-7 sm:pb-4 sm:pt-4">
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
          className="btn btn-primary btn-lg w-full min-[360px]:w-auto min-[360px]:flex-1 sm:flex-none"
          onClick={handleAdd}
          disabled={!complete}
        >
          <ShoppingBag size={17} aria-hidden="true" />
          Add deal to basket
        </button>
      </div>
    </div>
  );
}

export function OfferConfigModal({ dealId, onClose }) {
  const deal = dealId ? dealMap[dealId] : null;
  return (
    <Modal
      open={Boolean(deal)}
      onClose={onClose}
      title={deal ? deal.title : 'Meal deal'}
      eyebrow={
        deal
          ? deal.id === 'offer-14'
            ? 'Offer 14 · Weekend Only'
            : deal.id.startsWith('munch')
              ? 'Munch Box Deal'
              : `Offer ${deal.number}`
          : ''
      }
      size="lg"
    >
      {deal && <DealForm key={deal.id} deal={deal} onClose={onClose} />}
    </Modal>
  );
}

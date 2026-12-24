import { useDispatch, useSelector } from 'react-redux';
import { Check, MapPin, Store, Truck } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { setAreaId, setOrderType } from '../../features/checkout/checkoutSlice';
import { deliveryAreas, MIN_ORDER_DELIVERY } from '../../features/menu/data/delivery';
import { getOpeningStatus, site } from '../../features/menu/data/site';
import { formatPrice } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';

/**
 * Compact Delivery / Collection + delivery-area picker. Updates the same
 * checkout state the checkout page uses, so the chosen area and charge carry
 * straight through to the order. No GPS or guessed address is ever used.
 */
export function AreaPickerSheet() {
  const dispatch = useDispatch();
  const isOpen = useUIStore((s) => s.isAreaPickerOpen);
  const close = useUIStore((s) => s.closeAreaPicker);
  const orderType = useSelector((s) => s.checkout.orderType);
  const areaId = useSelector((s) => s.checkout.areaId);
  const areaChosen = useSelector((s) => s.checkout.areaChosen);
  const status = getOpeningStatus();

  const typeOptions = [
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'collection', label: 'Collection', icon: Store },
  ];

  return (
    <Modal
      open={isOpen}
      onClose={close}
      title="Delivery or collection"
      eyebrow="Where should your order go?"
      size="sm"
    >
      <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Order type">
        {typeOptions.map((option) => {
          const Icon = option.icon;
          const active = orderType === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => dispatch(setOrderType(option.id))}
              className={`flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border px-3 text-sm font-extrabold transition active:scale-[0.98] ${
                active
                  ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_26px_-18px_rgba(7,81,61,0.9)]'
                  : 'border-forest/15 bg-white/70 text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold/60'
              }`}
            >
              <Icon size={17} className={active ? 'text-gold-light' : 'text-gold-deep'} aria-hidden="true" />
              {option.label}
            </button>
          );
        })}
      </div>

      {orderType === 'delivery' ? (
        <div className="mt-5">
          <p className="field-label" id="area-picker-label">
            Delivery area
          </p>
          <div className="grid gap-2" role="radiogroup" aria-labelledby="area-picker-label">
            {deliveryAreas.map((area) => {
              const active = areaChosen && areaId === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => dispatch(setAreaId(area.id))}
                  className={`flex min-h-[56px] items-center justify-between gap-3 rounded-[1.1rem] border px-4 py-3 text-left transition duration-300 active:scale-[0.99] ${
                    active
                      ? 'border-forest bg-gradient-to-br from-gold/14 via-white/80 to-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_24px_-20px_rgba(7,81,61,0.5)]'
                      : 'border-forest/12 bg-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:border-gold/55 hover:bg-white/85'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <MapPin
                      size={16}
                      className={`shrink-0 ${active ? 'text-forest' : 'text-gold-deep'}`}
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug text-forest">{area.name}</span>
                      <span className="block text-[0.68rem] font-semibold text-charcoal/50">
                        Delivery charge {formatPrice(area.charge)}
                      </span>
                    </span>
                  </span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition ${
                      active ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light' : 'border-forest/15 bg-white text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check size={14} />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
            Delivery minimum {formatPrice(MIN_ORDER_DELIVERY)}. Not sure which area covers your address? Call us on{' '}
            <a href={site.phoneHref} className="font-bold text-forest underline underline-offset-2">
              {site.phoneDisplay}
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-forest/10 bg-cream/70 p-4 text-sm text-charcoal/75">
          <p className="font-bold text-forest">{site.name}</p>
          <p className="mt-0.5">{site.address}</p>
          <p className="mt-2 text-xs leading-relaxed text-charcoal/60">
            No minimum order for collection. Please collect within our opening hours — today {status.todayHours}.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={close}
        className="btn btn-primary btn-lg mt-5 w-full"
      >
        {orderType === 'delivery' && !areaChosen ? 'Done — I will pick an area later' : 'Done'}
      </button>
    </Modal>
  );
}

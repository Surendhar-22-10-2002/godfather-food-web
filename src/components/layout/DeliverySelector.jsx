import { useDispatch, useSelector } from 'react-redux';
import { ChevronRight, MapPin, Store, Truck } from 'lucide-react';
import { setOrderType } from '../../features/checkout/checkoutSlice';
import { deliveryAreaMap } from '../../features/menu/data/delivery';
import { formatPrice } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';

/**
 * Compact delivery / collection selector card used on the app home screen.
 * The area line opens the shared area picker sheet; until an area has been
 * explicitly chosen it asks the visitor to select one.
 */
export function DeliverySelector() {
  const dispatch = useDispatch();
  const orderType = useSelector((s) => s.checkout.orderType);
  const areaId = useSelector((s) => s.checkout.areaId);
  const areaChosen = useSelector((s) => s.checkout.areaChosen);
  const openAreaPicker = useUIStore((s) => s.openAreaPicker);
  const area = deliveryAreaMap[areaId];

  const options = [
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'collection', label: 'Collection', icon: Store },
  ];

  return (
    <div className="rounded-[1.3rem] border border-white/70 bg-gradient-to-b from-cream-light to-cream p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_22px_40px_-24px_rgba(0,0,0,0.6)]">
      <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Order type">
        {options.map((option) => {
          const Icon = option.icon;
          const active = orderType === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => dispatch(setOrderType(option.id))}
              className={`icon-hover inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.95rem] px-3 text-[0.8rem] font-extrabold transition duration-200 active:scale-[0.98] ${
                active
                  ? 'bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_20px_-14px_rgba(7,81,61,0.9)]'
                  : 'text-forest hover:bg-forest/5'
              }`}
            >
              <Icon size={15} className={active ? 'text-gold-light' : 'text-gold-deep'} aria-hidden="true" />
              {option.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={openAreaPicker}
        className="icon-hover mt-1.5 flex min-h-11 w-full items-center justify-between gap-2 rounded-[1rem] border border-forest/10 bg-cream/80 px-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition duration-200 hover:border-gold/50 hover:bg-cream active:scale-[0.99]"
        aria-label={
          orderType === 'collection'
            ? 'Collection from 25 Mill St, Driffield. Change delivery or collection'
            : areaChosen && area
              ? `Delivering to ${area.name}, charge ${formatPrice(area.charge)}. Change delivery area`
              : 'Select your delivery area'
        }
      >
        <span className="flex min-w-0 items-center gap-2">
          {orderType === 'collection' ? (
            <Store size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
          ) : (
            <MapPin size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
          )}
          {orderType === 'collection' ? (
            <span className="truncate text-[0.8rem] font-bold text-forest">Collect from 25 Mill St, Driffield</span>
          ) : areaChosen && area ? (
            <span className="truncate text-[0.74rem] text-charcoal/65 min-[360px]:text-[0.8rem]">
              <span className="font-semibold">Deliver to</span>
              <span className="mx-1.5 text-charcoal/30">·</span>
              <span className="font-extrabold text-forest">{area.name}</span>
              <span className="ml-1.5 font-bold text-gold-deep">{formatPrice(area.charge)}</span>
            </span>
          ) : (
            <span className="truncate text-[0.72rem] font-extrabold text-forest min-[360px]:text-[0.78rem] min-[400px]:text-[0.8rem]">
              Select your delivery area
            </span>
          )}
        </span>
        <span className="inline-flex shrink-0 items-center text-[0.64rem] font-extrabold uppercase tracking-[0.1em] text-gold-deep">
          {orderType === 'delivery' && !areaChosen ? (
            'Select'
          ) : (
            <>
              <span className="hidden min-[380px]:inline">Change location</span>
              <span className="min-[380px]:hidden">Change</span>
            </>
          )}
          <ChevronRight size={14} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

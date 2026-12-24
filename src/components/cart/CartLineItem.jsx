import { useDispatch } from 'react-redux';
import { Gift, Trash2 } from 'lucide-react';
import { removeLine, setReward, updateQuantity } from '../../features/cart/cartSlice';
import { formatPrice } from '../../features/menu/menuSelectors';
import { QuantityStepper } from '../ui/QuantityStepper';
import { SmartImage } from '../ui/SmartImage';

export function CartLineItem({ line }) {
  const dispatch = useDispatch();
  const isReward = line.type === 'reward';
  const isDeal = line.type === 'deal';

  const handleRemove = () => {
    if (isReward) {
      dispatch(setReward(null));
    } else {
      dispatch(removeLine(line.key));
    }
  };

  return (
    <li className="flex gap-3 border-b border-forest/10 py-4 last:border-b-0 sm:gap-3.5">
      <div className="media-frame h-[74px] w-[74px] shrink-0 self-start rounded-[1.05rem] border border-forest/10 sm:h-20 sm:w-20">
        <SmartImage src={line.image} alt={line.name} className="h-full w-full" sizes="80px" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {isDeal && <span className="badge badge-soft mb-1.5">{line.dealLabel}</span>}
            {isReward && (
              <span className="badge mb-1.5 inline-flex items-center gap-1 bg-gold text-charcoal">
                <Gift size={11} aria-hidden="true" />
                Complimentary
              </span>
            )}
            <p className="text-[0.92rem] font-bold leading-snug text-forest sm:text-sm">
              {line.name}
              {line.variantLabel ? <span className="font-semibold text-charcoal/55"> · {line.variantLabel}</span> : null}
            </p>
            {isReward && line.itemName && (
              <p className="mt-0.5 text-xs text-charcoal/65">{line.itemName} — requested, free of charge</p>
            )}
            {!isReward && line.description && (
              <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-charcoal/55">{line.description}</p>
            )}
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-[1.35rem] font-semibold tabular-nums leading-none text-forest">
              {isReward ? '£0.00' : formatPrice(line.unitPrice * line.quantity)}
            </p>
            {isReward && <p className="text-[0.68rem] text-charcoal/45 line-through">{formatPrice(line.regularPrice)}</p>}
            {!isReward && line.quantity > 1 && (
              <p className="text-[0.68rem] text-charcoal/45">{formatPrice(line.unitPrice)} each</p>
            )}
          </div>
        </div>

        {line.selections?.length > 0 && (
          <ul className="mt-2 space-y-1 rounded-xl bg-cream/70 px-3 py-2 text-[0.72rem] leading-snug text-charcoal/70">
            {line.selections.map((selection) => (
              <li key={selection.key}>
                <span className="font-semibold text-charcoal/55">{selection.label}:</span> {selection.text}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          {isReward ? (
            <span className="py-2 text-[0.7rem] font-semibold text-gold-deep">On-request voucher</span>
          ) : (
            <QuantityStepper
              size="sm"
              value={line.quantity}
              min={1}
              max={isDeal ? 10 : 20}
              label={`${line.name} quantity`}
              onChange={(quantity) => dispatch(updateQuantity({ key: line.key, quantity }))}
            />
          )}
          <button
            type="button"
            onClick={handleRemove}
            className="icon-hover inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-charcoal/50 transition duration-200 hover:bg-red-50 hover:text-red-700 active:scale-95 sm:-mr-1 sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[0.68rem] sm:tracking-[0.1em]"
            aria-label={`Remove ${line.name} from basket`}
          >
            <Trash2 size={13} aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

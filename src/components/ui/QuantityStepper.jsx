import { Minus, Plus } from 'lucide-react';

export function QuantityStepper({ value, onChange, min = 1, max = 20, label = 'Quantity', size = 'md' }) {
  // 44px touch targets on the app shell (< 640px); compact from sm upwards.
  const btn =
    size === 'sm'
      ? 'h-11 w-11 sm:h-8 sm:w-8'
      : 'h-11 w-11 sm:h-9 sm:w-9';
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-forest/15 bg-white/80 p-1"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className={`${btn} inline-flex items-center justify-center rounded-full text-forest transition duration-200 hover:bg-forest hover:text-cream-light active:scale-95 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-forest ${
          value <= min ? '' : 'icon-hover'
        }`}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={`Decrease ${label.toLowerCase()}`}
      >
        <Minus size={15} aria-hidden="true" />
      </button>
      <span className="min-w-8 text-center text-sm font-bold tabular-nums text-charcoal sm:min-w-7" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${btn} inline-flex items-center justify-center rounded-full text-forest transition duration-200 hover:bg-forest hover:text-cream-light active:scale-95 disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-forest ${
          value >= max ? '' : 'icon-hover'
        }`}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

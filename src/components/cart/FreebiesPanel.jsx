import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Gift, Lock, X } from 'lucide-react';
import { selectHasDeal, selectRewardState, setReward } from '../../features/cart/cartSlice';
import { menuItemMap } from '../../features/menu/data/menuData';
import { formatPrice } from '../../features/menu/menuSelectors';

export function FreebiesPanel({ compact = false }) {
  const dispatch = useDispatch();
  const rewardState = useSelector(selectRewardState);
  const hasDeal = useSelector(selectHasDeal);
  const [choices, setChoices] = useState({});

  const handleChoice = (reward, value) => {
    setChoices((prev) => ({ ...prev, [reward.id]: value }));
    if (reward.selected) {
      dispatch(setReward({ rewardId: reward.id, itemId: Number(value) }));
    }
  };

  return (
    <section
      className={`relative overflow-hidden rounded-[1.4rem] border border-gold/40 bg-gradient-to-br from-gold/20 via-gold/10 to-cream-light shadow-[var(--shadow-gold)] ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
      aria-labelledby="freebies-heading"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_18px_-12px_rgba(7,81,61,0.8)]">
          <Gift size={18} aria-hidden="true" />
        </span>
        <div>
          <h3 id="freebies-heading" className={`${compact ? 'text-xl' : 'text-2xl'} text-forest`}>
            Complimentary vouchers
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
            On request only — not included with other meal deals. Choose one voucher per order.
          </p>
        </div>
      </div>

      {hasDeal && (
        <p className="relative mt-4 flex items-start gap-2 rounded-[0.95rem] border border-forest/10 bg-cream-light/80 px-3 py-2.5 text-xs leading-relaxed text-charcoal/70">
          <Lock size={14} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
          Your basket contains a meal deal, so complimentary vouchers are not available on this order.
        </p>
      )}

      <ul className="relative mt-4 space-y-3">
        {rewardState.map((reward) => {
          const selectedValue = choices[reward.id] ?? reward.defaultItemId;
          const options = reward.allowedItems.map((id) => menuItemMap[id]).filter(Boolean);
          return (
            <li
              key={reward.id}
              className={`rounded-[1.05rem] border px-3.5 py-3 transition duration-300 ${
                reward.selected
                  ? 'border-forest/70 bg-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_26px_-20px_rgba(7,81,61,0.55)]'
                  : 'border-forest/10 bg-cream-light/70 hover:border-gold/50'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-forest">{reward.title}</p>
                  <p className="mt-0.5 text-[0.72rem] leading-snug text-charcoal/60">
                    {reward.subtitle} · Orders over {formatPrice(reward.threshold)}
                  </p>
                </div>
                <span
                  className={`badge ${reward.selected ? 'badge-house' : reward.eligible ? 'badge-new' : 'badge-soft'}`}
                >
                  {reward.selected ? 'Requested' : reward.eligible ? 'Unlocked' : `£${reward.remaining.toFixed(2)} to go`}
                </span>
              </div>

              {!compact && (
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-forest/10" aria-hidden="true">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${reward.eligible ? 'bg-gold' : 'bg-forest/45'}`}
                    style={{ width: `${reward.progress}%` }}
                  />
                </div>
              )}

              {reward.eligible && !hasDeal && (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  {options.length > 1 && (
                    <label className="min-w-0 flex-1">
                      <span className="sr-only">Choose your {reward.title.toLowerCase()} item</span>
                      <select
                        className="field-input !py-2 !text-base sm:!text-sm"
                        value={selectedValue}
                        onChange={(event) => handleChoice(reward, event.target.value)}
                      >
                        {options.map((item) => (
                          <option key={item.id} value={item.id}>
                            #{item.id} {item.name}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  {reward.selected ? (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm shrink-0"
                      onClick={() => dispatch(setReward(null))}
                    >
                      <X size={14} aria-hidden="true" />
                      Remove voucher
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm shrink-0"
                      onClick={() =>
                        dispatch(setReward({ rewardId: reward.id, itemId: Number(selectedValue) }))
                      }
                    >
                      Request voucher
                    </button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

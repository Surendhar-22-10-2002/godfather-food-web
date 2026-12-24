import { BadgePercent, Compass, Home, Plus, Search, ShoppingBag, Smartphone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { menuItemMap } from '../../features/menu/data/menuData';
import { formatPrice } from '../../features/menu/menuSelectors';

// Base design canvas; the whole phone is scaled from this so every size stays crisp.
const BASE_WIDTH = 208;
const BASE_HEIGHT = 424;

const featured = menuItemMap[25];
const secondDish = menuItemMap[64];
const thirdDish = menuItemMap[102];

/**
 * Decorative 3D smartphone mockup showing a preview of the upcoming Godfather
 * Food ordering app. Built from HTML/CSS + real menu imagery and prices, so it
 * adds no image weight and stays sharp at any size. Purely presentational:
 * hidden from assistive tech because the surrounding promo copy is the message.
 */
export function AppPhoneMockup({ width = BASE_WIDTH, float = true, floatDelay = '0s', showChip = true, className = '' }) {
  const scale = width / BASE_WIDTH;
  const height = Math.round(BASE_HEIGHT * scale);

  return (
    <div className={`relative shrink-0 ${className}`} style={{ width, height }} aria-hidden="true">
      <div
        className={`absolute inset-0 ${float ? 'animate-float-soft' : ''}`}
        style={{ '--float-rotate': '-5deg', animationDelay: floatDelay }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: BASE_WIDTH, height: BASE_HEIGHT, transform: `scale(${scale})` }}
        >
          <div className="phone-3d relative h-full w-full">
            {/* Side keys */}
            <span className="absolute -left-[3px] top-[92px] h-9 w-[3px] rounded-l-full bg-[#2b2b25]" />
            <span className="absolute -left-[3px] top-[136px] h-12 w-[3px] rounded-l-full bg-[#2b2b25]" />
            <span className="absolute -right-[3px] top-[112px] h-14 w-[3px] rounded-r-full bg-[#2b2b25]" />

            {/* Bezel */}
            <div className="relative h-full w-full rounded-[2.25rem] bg-gradient-to-b from-[#4a4a42] via-[#10100d] to-[#26261f] p-[7px] shadow-[0_42px_70px_-30px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.18),inset_0_2px_3px_rgba(255,255,255,0.22)]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-cream-light">
                {/* Glass sheen + dynamic island */}
                <span
                  className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(118deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0)_28%,rgba(255,255,255,0)_74%,rgba(255,255,255,0.1)_100%)]"
                />
                <span className="absolute left-1/2 top-[7px] z-50 h-[15px] w-[62px] -translate-x-1/2 rounded-full bg-[#090907]" />

                <div className="flex h-full flex-col">
                  {/* App header */}
                  <div className="surface-forest relative shrink-0 px-3 pb-3 pt-[26px] text-cream-light">
                    <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25" />
                    <div className="relative flex items-center gap-1.5">
                      <span className="flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-forest-deep">
                        <BrandLogo sizes="20px" />
                      </span>
                      <span className="font-display text-[0.8rem] font-semibold leading-none">The Godfather</span>
                      <span className="ml-auto rounded-full border border-cream/20 bg-cream/10 px-1.5 py-0.5 text-[0.4rem] font-bold uppercase tracking-[0.1em] text-gold-light">
                        Driffield
                      </span>
                    </div>
                    <p className="relative mt-2 font-display text-[1.02rem] font-semibold leading-[0.98]">
                      Your favourites,
                      <br />
                      <em className="text-gold-light">one tap away.</em>
                    </p>
                    <div className="relative mt-2 flex items-center gap-1.5 rounded-full bg-cream-light px-2.5 py-1.5 text-forest/55 shadow-[0_8px_16px_-10px_rgba(0,0,0,0.7)]">
                      <Search size={10} />
                      <span className="text-[0.5rem] font-semibold">Search pizza, burgers…</span>
                    </div>
                  </div>

                  {/* Featured dish card */}
                  <div className="relative z-10 -mt-2 shrink-0 px-2.5">
                    <div className="relative overflow-hidden rounded-[0.95rem] border border-gold/30 bg-gradient-to-br from-forest to-forest-deep p-2.5 text-cream-light shadow-[0_16px_26px_-18px_rgba(4,57,43,0.95)]">
                      <img
                        src={featured.image}
                        alt=""
                        width="260"
                        height="260"
                        loading="lazy"
                        decoding="async"
                        className="pointer-events-none absolute -right-5 -top-3 w-[64%] -rotate-6 drop-shadow-[0_14px_14px_rgba(0,0,0,0.45)]"
                      />
                      <span className="badge badge-new !px-1.5 !py-0.5 !text-[0.4rem] !tracking-[0.12em]">House</span>
                      <p className="relative mt-2 max-w-[62%] font-display text-[1.08rem] font-semibold leading-[0.92]">
                        {featured.name}
                      </p>
                      <p className="relative mt-1 max-w-[58%] text-[0.46rem] leading-snug text-cream/65">{featured.description}</p>
                      <div className="relative mt-2 flex items-center justify-between gap-2">
                        <span className="font-display text-[0.95rem] font-semibold leading-none text-gold-light">
                          from {formatPrice(featured.price)}
                        </span>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-charcoal">
                          <Plus size={11} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Category chips */}
                  <div className="mt-2.5 flex shrink-0 gap-1 overflow-hidden px-2.5">
                    {['Pizzas', 'Burgers', 'Wraps'].map((label, index) => (
                      <span
                        key={label}
                        className={`rounded-full px-2 py-1 text-[0.46rem] font-extrabold uppercase tracking-[0.06em] ${
                          index === 0 ? 'bg-forest text-cream-light' : 'bg-forest/8 text-forest'
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  {/* Two real dishes */}
                  <div className="mt-2 shrink-0 space-y-1.5 px-2.5">
                    {[secondDish, thirdDish].map((dish) => (
                      <div key={dish.id} className="flex items-center gap-2 rounded-xl border border-forest/10 bg-white/80 p-1.5 shadow-[0_8px_16px_-14px_rgba(37,37,31,0.5)]">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest/8">
                          <img src={dish.image} alt="" width="64" height="64" loading="lazy" decoding="async" className="h-7 w-7 object-contain" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-[0.7rem] font-semibold leading-none text-forest">{dish.name}</span>
                          <span className="mt-1 block text-[0.46rem] font-bold text-charcoal/45">{dish.categoryName}</span>
                        </span>
                        <span className="shrink-0 font-display text-[0.72rem] font-semibold leading-none text-forest">{formatPrice(dish.price)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Mini bottom tab bar */}
                  <div className="mt-auto flex shrink-0 items-center justify-around border-t border-forest/10 bg-cream-light/95 px-2 pb-2.5 pt-1.5">
                    {[
                      { icon: Home, active: true },
                      { icon: Compass, active: false },
                      { icon: BadgePercent, active: false },
                      { icon: ShoppingBag, active: false },
                    ].map((tab, index) => {
                      const Icon = tab.icon;
                      return (
                        <span
                          key={index}
                          className={`flex h-6 w-8 items-center justify-center rounded-full ${
                            tab.active ? 'bg-forest text-gold-light' : 'text-charcoal/45'
                          }`}
                        >
                          <Icon size={10} strokeWidth={2.3} />
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating "soon" chip anchored to the phone */}
            {showChip && (
              <span className="absolute -right-9 top-[37%] hidden items-center gap-1 rounded-full bg-gold px-2.5 py-1.5 text-[0.52rem] font-extrabold uppercase tracking-[0.14em] text-charcoal shadow-[0_14px_26px_-12px_rgba(200,166,107,0.9)] min-[420px]:inline-flex">
                <Smartphone size={11} />
                Soon
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

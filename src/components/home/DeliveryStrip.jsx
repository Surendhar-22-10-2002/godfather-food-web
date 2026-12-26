import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShoppingBag, Truck } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { MIN_ORDER_DELIVERY, deliveryAreas } from '../../features/menu/data/delivery';
import { formatPrice } from '../../features/menu/menuSelectors';

export function DeliveryStrip() {
  return (
    <section
      data-edit-block='{"type":"DELIVERY_AREAS"}'
      className="delivery-map relative overflow-hidden bg-cream-deep py-14 sm:py-20 lg:py-24"
      aria-labelledby="delivery-areas-heading"
    >
      <div className="ambient-forest pointer-events-none absolute -right-24 -top-16 h-96 w-96 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
      <div className="ambient-gold pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
      <svg
        className="map-route hidden lg:block"
        viewBox="0 0 1200 160"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 118 C 180 20, 320 160, 520 84 S 880 12, 1240 96"
          stroke="rgba(168, 134, 75, 0.42)"
          strokeWidth="1.5"
          strokeDasharray="3 7"
          strokeLinecap="round"
        />
        <circle cx="260" cy="74" r="4" fill="#C8A66B" />
        <circle cx="760" cy="86" r="4" fill="#07513D" />
        <circle cx="1040" cy="58" r="4" fill="#C8A66B" />
      </svg>

      <div className="container-lux relative z-[1]">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <SectionHeading
              eyebrow="Delivery & collection"
              title={
                <span id="delivery-areas-heading">
                  Hot, fresh,
                  <br className="hidden sm:inline" />{' '}
                  <em className="font-display italic text-gold-deep">right to your door.</em>
                </span>
              }
              lead="We deliver across Driffield and the surrounding villages. Choose your area at checkout and your delivery charge is added clearly before you pay."
            />

            <div className="mt-7 grid gap-3 min-[420px]:grid-cols-2 sm:mt-8">
              <div className="info-card info-card-interactive p-4 sm:p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-[0.85rem] border border-gold/35 bg-gold/15 text-gold-deep">
                  <Truck size={18} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-deep">Delivery minimum order</p>
                <p className="mt-1 font-display text-[2.1rem] font-semibold leading-none text-forest">
                  {formatPrice(MIN_ORDER_DELIVERY)}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/55">Applies to delivery orders across all areas.</p>
              </div>
              <div className="info-card info-card-interactive p-4 sm:p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-[0.85rem] bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <ShoppingBag size={17} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-deep">Collection · no minimum</p>
                <p className="mt-1 font-display text-[2.1rem] font-semibold leading-none text-forest">Collect</p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/55">25 Mill St, Driffield, YO25 6TN — ready when you are.</p>
              </div>
            </div>

            <Link to="/menu" className="btn btn-primary mt-6 w-full sm:mt-7 sm:w-auto">
              Start your order
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-light rounded-[1.6rem] p-2.5 sm:p-3">
              <p className="px-3 pb-2 pt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold-deep">
                Delivery areas &amp; charges
              </p>
              <Stagger as="ul" className="grid gap-2 sm:grid-cols-2" stagger={0.045} amount={0.15}>
                {deliveryAreas.map((area) => (
                  <StaggerItem
                    key={area.id}
                    as="li"
                    y={10}
                    className="card-lift flex items-center justify-between gap-3 rounded-[1.05rem] border border-forest/10 bg-white/70 px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold/55 hover:bg-white/90 sm:px-3.5"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                        <MapPin size={14} aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold leading-snug text-forest">{area.name}</span>
                    </span>
                    <span className="shrink-0 rounded-full border border-white/10 bg-gradient-to-b from-forest to-forest-deep px-3.5 py-1.5 font-display text-lg font-semibold leading-none text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_14px_-10px_rgba(7,81,61,0.8)]">
                      {formatPrice(area.charge)}
                    </span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/55">
              Delivery charges are set by area. Minimum order {formatPrice(MIN_ORDER_DELIVERY)} applies to delivery orders. Free
              complimentary vouchers are available on request only and cannot be used with meal deals.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

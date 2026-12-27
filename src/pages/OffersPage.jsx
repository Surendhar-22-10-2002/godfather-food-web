import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Check, Gift, Sparkles } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { LazyOfferConfigPanel } from '../components/offers/LazyOfferConfigPanel';
import { SmartImage } from '../components/ui/SmartImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import {
  dealMap,
  munchBoxOptions,
  offerGroups,
  offers,
  weekendOffer,
} from '../features/menu/data/offers';
import { rewards } from '../features/cart/rewards';
import { formatPrice } from '../features/menu/menuSelectors';

function OfferCard({ offer, onBuild }) {
  const folio = String(offer.number).padStart(2, '0');
  return (
    <article
      id={offer.id}
      className="menu-section-anchor offer-card offer-ticket group relative flex h-full flex-col transition-[border-color,box-shadow] duration-300 ease-[var(--ease-lux)] hover:border-gold/70 hover:shadow-[0_30px_50px_-32px_rgba(7,81,61,0.55)]"
    >
      <div className="offer-ticket-media relative aspect-[16/9] w-full shrink-0 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 46%, rgba(200,166,107,0.3) 0%, rgba(13,106,82,0.26) 44%, rgba(4,57,43,0) 72%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20"
          aria-hidden="true"
        />
        <SmartImage
          src={offer.image}
          alt=""
          className="absolute inset-0 h-full w-full p-3"
          imgClassName="showcase-cutout transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
          transparent
          fit="contain"
          sizes="(min-width: 1024px) 340px, (min-width: 768px) 50vw, 100vw"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span
          className="offer-ticket-folio pointer-events-none absolute right-2 top-0 select-none font-display text-[4.2rem] font-semibold italic leading-none text-cream-light/[0.16]"
          aria-hidden="true"
        >
          {folio}
        </span>
        <span className="offer-ticket-tag absolute left-3 top-3 z-[3]">
          <span className="offer-ticket-tag-label">Deal</span>
          <span className="offer-ticket-tag-num">{folio}</span>
        </span>
      </div>

      {/* Perforated ticket stub carrying the gold price badge */}
      <div className="offer-ticket-stub relative z-[5]">
        <span className="price-chip offer-ticket-price absolute right-4 top-0 -translate-y-1/2 px-3 py-1.5 font-display text-[1.3rem] font-semibold leading-none sm:text-[1.45rem]">
          {formatPrice(offer.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-3.5 sm:pb-3.5">
        <h3 className="font-display text-[1.45rem] font-semibold leading-none text-forest sm:text-[1.6rem]">{offer.title}</h3>
        <p className="mt-2 text-[0.8rem] leading-relaxed text-charcoal/70">{offer.description}</p>
        <ul className="mt-3 grid gap-x-3 gap-y-1 sm:grid-cols-2">
          {offer.includes.map((line) => (
            <li key={line} className="flex items-start gap-1.5 text-[0.7rem] leading-snug text-charcoal/65">
              <span className="mt-px flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-gold/18 text-gold-deep">
                <Check size={9} aria-hidden="true" />
              </span>
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-dashed border-gold/35 pt-3">
            <span className="hidden text-[0.58rem] font-bold uppercase tracking-[0.16em] text-gold-deep sm:block">
              Build your own
            </span>
            <button type="button" className="btn btn-gold btn-sm w-full sm:w-auto" onClick={() => onBuild(offer.id)}>
              Choose &amp; add to cart
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function OffersPage() {
  usePageMeta({
    title: 'Meal Deals & Offers',
    description:
      'Explore The Godfather Food meal deals in Driffield: 13 numbered offers, the Munch Box Deal with three options, weekend Dum Biryani Feast and complimentary vouchers on orders over £20, £25, £35 and £40.',
    path: '/offers',
  });

  const [activeDealId, setActiveDealId] = useState(null);
  const triggerRef = useRef(null);
  const activeDeal = activeDealId ? dealMap[activeDealId] : null;

  // Remember which card opened the inline builder so focus can return there on close.
  const openDeal = (dealId) => {
    triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveDealId(dealId);
  };

  const closeDeal = () => {
    setActiveDealId(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    window.requestAnimationFrame(() => trigger?.focus?.({ preventScroll: true }));
  };

  return (
    <div className="bg-cream">
      <section className="surface-forest relative overflow-hidden">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full border border-gold/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[14%] top-10 hidden h-2 w-2 rounded-full bg-gold/70 shadow-[0_0_18px_6px_rgba(200,166,107,0.35)] lg:block"
          aria-hidden="true"
        />
        <div className="offers-hero-stub" aria-hidden="true">
          <em>Deal stubs</em>
          <span>01 — 13</span>
        </div>
        <div className="container-lux relative z-[2] pb-5 pt-4 sm:py-16 lg:py-20">
          <div className="animate-fade-up">
          <span className="eyebrow eyebrow-light">Meal deals &amp; vouchers</span>
          <h1 className="mt-2.5 max-w-4xl text-balance text-[2rem] leading-[0.98] text-cream-light min-[400px]:text-[2.25rem] sm:mt-5 sm:text-6xl sm:leading-[0.94] lg:text-7xl">
            Deals made for sharing,
            <em className="block font-display italic text-gold-light">from £16.99.</em>
          </h1>
          <p className="mt-2.5 max-w-2xl text-pretty text-[0.82rem] leading-relaxed text-cream/70 sm:mt-5 sm:text-base">
            Thirteen numbered meal deals, the Munch Box Deal with three options and our weekend-only Dum Biryani Feast.
            Configure your choices and add the deal straight to your cart.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:gap-3">
            <a href="#offer-1" className="btn btn-gold btn-sm !px-3 sm:!px-6">
              <span className="sm:hidden">View deals</span>
              <span className="hidden sm:inline">Browse the 13 deals</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link to="/menu" className="btn btn-outline-light btn-sm !px-3 sm:!px-6">
              Full menu
            </Link>
          </div>
          </div>
        </div>
      </section>

      <div className="container-lux pb-10 pt-7 sm:py-16 lg:py-20">
        {offerGroups.map((group) => {
          const groupOffers = offers.filter((offer) => offer.group === group.id);
          const groupDeal = activeDeal && groupOffers.some((offer) => offer.id === activeDeal.id) ? activeDeal : null;
          return (
            <section
              key={group.id}
              data-edit-block='{"type":"MEAL_DEAL"}'
              className="mb-14 last:mb-0 sm:mb-16"
              aria-labelledby={`group-${group.id}`}
            >
              <div className="mb-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-gold-deep">{group.range}</p>
                    <h2 id={`group-${group.id}`} className="mt-1 font-display text-[2.1rem] font-semibold leading-none text-forest sm:text-[2.6rem]">
                      {group.title}
                    </h2>
                  </div>
                  <p className="inline-flex w-fit items-center rounded-full border border-dashed border-gold/55 bg-cream-light/80 px-3.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                    {groupOffers.length} {groupOffers.length === 1 ? 'deal' : 'deals'}
                  </p>
                </div>
                <div className="rule-gold mt-4" aria-hidden="true" />
              </div>
              <Stagger className="grid gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.06} amount={0.05}>
                {groupOffers.map((offer) => (
                  <StaggerItem key={offer.id} className="h-full" y={14}>
                    <OfferCard offer={offer} onBuild={openDeal} />
                  </StaggerItem>
                ))}
              </Stagger>
              {groupDeal && (
                <div className="mt-5 sm:mt-6">
                  <LazyOfferConfigPanel deal={groupDeal} onClose={closeDeal} />
                </div>
              )}
            </section>
          );
        })}

        {/* Munch Box Deal */}
        <section
          id="munch-box"
          className="menu-section-anchor relative mb-14 overflow-hidden rounded-[1.75rem] border border-gold/35 bg-gradient-to-br from-cream-deep via-cream to-cream-deep p-5 shadow-[0_30px_60px_-44px_rgba(7,81,61,0.6)] sm:mb-16 sm:rounded-[2rem] sm:p-8 lg:p-10"
          aria-labelledby="munch-box-heading"
        >
          <div className="ambient-gold pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-80 blur-2xl" aria-hidden="true" />
          <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
          <Reveal className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Munch Box Deal · Any option only"
              title={
                <span id="munch-box-heading">
                  One box.
                  <br />
                  <em className="font-display italic text-gold-deep">Three ways to munch.</em>
                </span>
              }
              lead="Pick the box that suits your mood — each one comes with its own sides, a can of Pepsi and garlic mayo, all for one price."
            />
            <p className="price-chip shrink-0 self-start px-5 py-2.5 font-display text-3xl font-semibold leading-none lg:self-auto">
              {formatPrice(11.99)}
            </p>
          </Reveal>

          <Stagger className="relative mt-7 grid gap-5 sm:mt-8 lg:grid-cols-3" stagger={0.08} amount={0.08}>
            {munchBoxOptions.map((option) => (
              <StaggerItem
                key={option.id}
                as="article"
                y={16}
                className="group card-lift flex h-full flex-col rounded-[1.5rem] border border-forest/10 bg-cream-light p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_36px_-28px_rgba(37,37,31,0.5)] hover:border-gold/55 hover:shadow-[0_34px_56px_-30px_rgba(7,81,61,0.5)]"
              >
                <div className="media-frame relative aspect-[16/10] w-full rounded-[1.15rem]">
                  <SmartImage
                    src={option.image}
                    alt={option.title}
                    className="absolute inset-0 h-full w-full"
                    imgClassName="transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.05]"
                    sizes="(min-width: 1024px) 380px, 100vw"
                  />
                  <span className="badge badge-soft absolute left-3 top-3 z-[3] bg-cream-light/95 shadow-sm">{option.number}</span>
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-3 pt-4 sm:px-3.5">
                  <h3 className="font-display text-[1.8rem] font-semibold leading-none text-forest">
                    {option.id === 'munch-1' ? 'Burger Box' : option.id === 'munch-2' ? 'Wrap Box' : 'Pizza Box'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{option.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-forest/10 pt-4">
                    {option.includes.map((line) => (
                      <li key={line} className="flex items-start gap-1.5 text-xs text-charcoal/65">
                        <Check size={12} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-3 pt-5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
                    <span className="font-display text-[2rem] font-semibold leading-none text-forest">{formatPrice(option.price)}</span>
                    <button type="button" className="btn btn-gold btn-sm w-full min-[400px]:w-auto" onClick={() => openDeal(option.id)}>
                      Build option
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {activeDeal && activeDeal.id.startsWith('munch') && (
            <div className="relative mt-5 sm:mt-6">
              <LazyOfferConfigPanel deal={activeDeal} onClose={closeDeal} />
            </div>
          )}
        </section>

        {/* Weekend Offer 14 */}
        <section
          id={weekendOffer.id}
          data-edit-block='{"type":"MEAL_DEAL"}'
          className="menu-section-anchor surface-forest relative mb-14 overflow-hidden rounded-[1.75rem] border border-gold/40 p-5 text-cream-light shadow-[0_36px_70px_-44px_rgba(4,57,43,0.9)] sm:mb-16 sm:rounded-[2rem] sm:p-8 lg:p-10"
          aria-labelledby="weekend-offer-heading"
        >
          <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
          <div className="app-promo-glow pointer-events-none absolute -right-10 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-80 blur-2xl" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full border border-gold/15"
            aria-hidden="true"
          />
          <Reveal className="relative grid items-center gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-new">Offer 14 · Weekend only</span>
                <span className="badge border border-cream/25 text-cream/75">
                  <CalendarClock size={11} aria-hidden="true" />
                  Friday – Sunday
                </span>
              </div>
              <h2 id="weekend-offer-heading" className="mt-4 text-balance text-[2.1rem] leading-[1] text-cream-light sm:text-5xl sm:leading-[0.98]">
                The Dum Biryani Feast
                <em className="block font-display italic text-gold-light">— sealed in one pot.</em>
              </h2>
              <div className="rule-gold mt-5 max-w-md" aria-hidden="true" />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70">{weekendOffer.description}</p>
              <div className="mt-6 flex flex-col items-start gap-4 min-[400px]:flex-row min-[400px]:items-center min-[400px]:flex-wrap">
                <span className="price-chip px-5 py-2 font-display text-[2.1rem] font-semibold leading-none">{formatPrice(weekendOffer.price)}</span>
                <button type="button" className="btn btn-gold btn-lg w-full min-[400px]:w-auto" onClick={() => openDeal(weekendOffer.id)}>
                  Build the weekend feast
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[240px] sm:max-w-[280px]">
              <div
                className="arch-frame pointer-events-none absolute -inset-2 border border-gold/30 sm:-inset-3"
                aria-hidden="true"
              />
              <div className="arch-frame media-frame relative aspect-[4/5] w-full border border-gold/45 shadow-[0_40px_70px_-36px_rgba(0,0,0,0.85)]">
                <SmartImage
                  src="/images/menu/biryani.webp"
                  alt="Dum biryani served in a traditional pot"
                  className="h-full w-full"
                  sizes="(min-width: 1024px) 300px, 70vw"
                />
              </div>
            </div>
          </Reveal>

          {activeDeal?.id === weekendOffer.id && (
            <div className="relative mt-6 sm:mt-7">
              <LazyOfferConfigPanel deal={activeDeal} onClose={closeDeal} />
            </div>
          )}
        </section>

        {/* Complimentary vouchers */}
        <section
          data-edit-block='{"type":"REWARD_TIER"}'
          className="info-card relative overflow-hidden p-5 sm:p-8 lg:p-10"
          aria-labelledby="vouchers-heading"
        >
          <div className="ambient-gold pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
          <Reveal className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Complimentary vouchers"
              title={
                <span id="vouchers-heading">
                  A little extra,
                  <br className="hidden sm:inline" />{' '}
                  <em className="font-display italic text-gold-deep">on the house.</em>
                </span>
              }
              lead="When your basket reaches a threshold, you can request one complimentary voucher in your basket. On request only — not included with other meal deals."
            />
            <Link to="/menu" className="btn btn-outline w-full shrink-0 sm:w-auto">
              Start an order
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>

          <Stagger className="relative mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06} amount={0.1}>
            {rewards.map((reward) => (
              <StaggerItem key={reward.id} as="article" y={12} className="voucher-card flex flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[0.85rem] bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_18px_-12px_rgba(7,81,61,0.8)]">
                    <Gift size={17} aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-semibold italic text-gold-deep">Reward</span>
                </div>
                <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-deep">On orders over</p>
                <p className="font-display text-4xl font-semibold leading-none text-forest">{formatPrice(reward.threshold)}</p>
                <div className="my-3.5 border-t border-dashed border-gold/45" aria-hidden="true" />
                <h3 className="font-display text-[1.55rem] font-semibold leading-tight text-forest">{reward.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal/60">{reward.subtitle}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="relative mt-5 flex items-start gap-2 text-xs leading-relaxed text-charcoal/60">
            <Sparkles size={14} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
            Complimentary vouchers are added on request in your basket or cart page. One voucher per order, while stocks last,
            and not available with meal deals. The threshold is based on paid items before any voucher is added.
          </p>
        </section>

        <p className="mt-8 rounded-2xl border border-forest/10 bg-cream-light/70 px-5 py-4 text-xs leading-relaxed text-charcoal/60">
          Meal deal prices and contents are taken from the printed menu. Offers are subject to availability and cannot be
          exchanged for cash. Offer 14 is available Friday to Sunday only with limited pots each night — pre-order is
          recommended. If you have an allergy or dietary requirement, please call us on{' '}
          <a href="tel:+441377272632" className="font-bold text-forest underline underline-offset-2">
            01377 272 632
          </a>
          .
        </p>
      </div>
    </div>
  );
}

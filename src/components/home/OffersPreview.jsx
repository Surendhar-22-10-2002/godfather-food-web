import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal';
import { TiltCard } from '../ui/TiltCard';
import { offers } from '../../features/menu/data/offers';
import { formatPrice } from '../../features/menu/menuSelectors';
import { selectStorefrontSection } from '../../features/storefront/storefrontSlice';

const previewIds = ['offer-3', 'offer-8', 'offer-11'];
const previewDeals = previewIds.map((id) => offers.find((offer) => offer.id === id)).filter(Boolean);

export function OffersPreview() {
  const sec = useSelector((s) => selectStorefrontSection(s, 'HOME', 'DEALS_PREVIEW'));
  return (
    <section
      data-edit-block='{"type":"PAGE_SECTION","pageCode":"HOME","sectionCode":"DEALS_PREVIEW"}'
      className="offers-band surface-forest relative overflow-hidden py-14 sm:py-20 lg:py-24"
      aria-labelledby="meal-deals-heading"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full border border-gold/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-10 h-[380px] w-[380px] rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <SectionHeading
              light
              eyebrow={sec?.eyebrow || 'Meal deals'}
              title={
                sec?.title ? (
                  <span id="meal-deals-heading">{sec.title}</span>
                ) : (
                  <span id="meal-deals-heading">
                    Made for sharing.
                    <br className="hidden sm:inline" />{' '}
                    <em className="font-display italic text-gold-light">Priced to bring everyone.</em>
                  </span>
                )
              }
              lead={sec?.description || 'Thirteen numbered meal deals, a Munch Box Deal with three options, and our weekend Dum Biryani Feast — all built around the dishes on our menu.'}
            />
            <Link to="/offers" className="btn btn-gold w-full shrink-0 sm:w-auto">
              View all meal deals
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Stagger className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-3" stagger={0.09} amount={0.1}>
          {previewDeals.map((offer) => (
            <StaggerItem key={offer.id} className="h-full" y={18}>
              <TiltCard
                as={Link}
                to={`/offers#${offer.id}`}
                max={5}
                perspective={1300}
                className="group flex h-full flex-col rounded-[1.5rem] border border-cream/15 bg-cream-light/[0.06] p-3 shadow-[0_24px_50px_-36px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-300 ease-[var(--ease-lux)] hover:border-gold/50 hover:bg-cream-light/[0.1] hover:shadow-[0_34px_64px_-36px_rgba(0,0,0,0.8)] active:scale-[0.99] sm:rounded-[1.6rem]"
              >
                <div className="relative">
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[1.15rem] border border-gold/20 bg-forest-deep/85">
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
                      className="relative h-full w-full p-3.5 sm:p-4"
                      imgClassName="showcase-cutout transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                      transparent
                      fit="contain"
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-forest-deep/65 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-sm">
                      <span className="font-display text-[1.05rem] font-semibold leading-none">
                        {String(offer.number).padStart(2, '0')}
                      </span>
                      Offer {offer.number}
                    </span>
                  </div>
                  <span className="price-chip depth-2 absolute -bottom-4 right-3 z-20 px-4 py-2 font-display text-[1.7rem] font-semibold leading-none sm:text-3xl">
                    {formatPrice(offer.price)}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-7 sm:px-3 sm:pb-3">
                  <h3 className="font-display text-[1.85rem] font-semibold leading-[1.02] text-cream-light sm:text-[2rem] sm:leading-none">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/70 sm:mt-3">{offer.description}</p>
                  <ul className="mt-4 space-y-1.5 sm:mt-5 sm:space-y-2">
                    {offer.includes.slice(0, 4).map((line) => (
                      <li key={line} className="flex items-start gap-2 text-xs leading-snug text-cream/70">
                        <Check size={13} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-light sm:min-h-0 sm:pt-6">
                    <span className="border-b border-gold/40 pb-0.5 transition-colors duration-300 group-hover:border-gold-light">
                      Build this deal
                    </span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 ease-[var(--ease-lux)] group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal
          delay={0.08}
          y={14}
          className="glass-dark mt-4 flex flex-col items-start justify-between gap-4 rounded-[1.5rem] px-5 py-5 sm:mt-5 sm:flex-row sm:items-center sm:rounded-[1.6rem] sm:px-7"
        >
          <div>
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-gold-light">New on the menu</p>
            <p className="mt-1 font-display text-[1.55rem] font-semibold leading-tight text-cream-light sm:text-2xl">
              Munch Box Deal — any option only, {formatPrice(11.99)}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-cream/65">
              Burger box, wrap box or 10&quot; pizza box — each with its own sides and a drink.
            </p>
          </div>
          <Link to="/offers#munch-box" className="btn btn-outline-light btn-sm w-full shrink-0 sm:w-auto">
            See the three options
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { SmartImage } from '../ui/SmartImage';
import { categories } from '../../features/menu/data/categories';
import { menuItems } from '../../features/menu/data/menuData';
import { offers, munchBoxOptions } from '../../features/menu/data/offers';
import { getOpeningStatus, site } from '../../features/menu/data/site';
import { selectStorefrontSection } from '../../features/storefront/storefrontSlice';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Cinematic hero: editorial copy sits beside a layered food stage built from
 * the arch-framed feast photo and transparent food renders. Pointer movement
 * shifts each layer by a different amount (desktop, fine pointers only) and
 * scrolling adds a gentle depth drift — no scroll-jacking, no continuous spin.
 *
 * Scroll-driven drift is implemented with a passive scroll listener + linear
 * interpolation instead of framer-motion's useScroll/useTransform, so
 * framer-motion loads on demand only when other components need it.
 */
export function Hero() {
  const heroSec = useSelector((s) => selectStorefrontSection(s, 'HOME', 'HERO'));
  const status = getOpeningStatus();
  const sectionRef = usePointerParallax();
  const reduceMotion = prefersReducedMotion();

  // Scroll-driven parallax drift (0..1) computed from a passive scroll listener.
  const [scrollYProgress, setScrollYProgress] = useState(0);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      setScrollYProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionRef]);

  const drift = (pct) => (reduceMotion ? undefined : `${pct * scrollYProgress}%`);

  return (
    <section
      ref={sectionRef}
      data-edit-block='{"type":"PAGE_SECTION","pageCode":"HOME","sectionCode":"HERO"}'
      className="hero-section surface-forest relative overflow-hidden"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="hero-sunburst" aria-hidden="true" />
      <span className="edge-serial edge-serial-light" aria-hidden="true">
        25 Mill Street · Driffield · Est. 2010
      </span>

      {/* Cinematic lighting + architectural rings */}
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full opacity-90 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, rgba(200,166,107,0.3) 0%, rgba(13,106,82,0.22) 40%, rgba(4,57,43,0) 68%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full border border-gold/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[380px] w-[380px] rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[46%] top-24 hidden h-2 w-2 rounded-full bg-gold/70 shadow-[0_0_18px_6px_rgba(200,166,107,0.35)] lg:block"
        aria-hidden="true"
      />

      <div className="container-lux relative">
        <div className="flex flex-col pb-12 pt-10 sm:pb-12 sm:pt-14 lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_auto_auto] lg:gap-x-6 lg:pb-16 lg:pt-20 xl:gap-x-10 xl:pb-20 xl:pt-24">
          {/* Eyebrow → headline → short description */}
          <div className="order-1 animate-fade-up lg:col-start-1 lg:row-start-1 lg:self-end">
            <span className="eyebrow eyebrow-light">{heroSec?.eyebrow || 'Driffield · Est. 2010'}</span>
            <h1 className="mt-4 text-balance text-[clamp(2.625rem,11.2vw,3.375rem)] leading-[0.95] text-cream-light sm:mt-5 sm:text-6xl lg:text-[4.4rem] xl:text-[5.1rem]">
              {heroSec?.title || 'A taste worth'}
              <span className="block font-display italic text-gold-light">
                {heroSec?.subtitle || 'coming back for.'}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-cream/75 sm:mt-6 sm:text-base">
              {heroSec?.description ||
                'Hand-stretched pizzas, char-grilled kebabs, stacked burgers and a proper Indian kitchen — cooked fresh to order at our Driffield kitchen for delivery or collection.'}
            </p>
          </div>

          {/* Layered 3D food stage */}
          <div className="hero-stage relative order-2 mx-auto mt-8 w-full max-w-[430px] sm:max-w-[520px] lg:order-none lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:max-w-[600px] lg:self-center">
            {/* Warm key light behind the arch */}
            <div
              className="hero-glow pointer-events-none absolute left-1/2 top-1/2 z-0 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              aria-hidden="true"
            />
            {/* Ground shadow under the whole stage */}
            <div
              className="hero-stage-shadow pointer-events-none absolute bottom-[3%] left-1/2 z-[1] h-12 w-[70%] -translate-x-1/2"
              aria-hidden="true"
            />

            {/* Centre arch (slowest layer) */}
            <div
              className="hero-layer relative z-[2] mx-auto w-[77%]"
              style={{ '--parallax-x': '10px', '--parallax-y': '8px' }}
            >
              <LazyMotionTag
                as="div"
                style={{ y: drift(9) }}
                className="preserve-3d relative"
              >
                <div
                  className="arch-frame pointer-events-none absolute -inset-[9px] border border-gold/25 sm:-inset-[11px]"
                  aria-hidden="true"
                />
                <div className="arch-frame relative aspect-[4/5] w-full overflow-hidden border border-gold/45 bg-forest-deep/70 shadow-[0_55px_100px_-40px_rgba(0,0,0,0.85)]">
                  <SmartImage
                    src="/images/hero/hero-feast.webp"
                    alt="A spread of pizzas, grills, curries and sides from The Godfather Food"
                    className="h-full w-full"
                    imgClassName="scale-[1.03] object-cover"
                    eager
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 400px, 77vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_75%_at_15%_0%,rgba(255,255,255,0.18),transparent_46%)]"
                    aria-hidden="true"
                  />
                </div>
              </LazyMotionTag>
            </div>

            {/* Pizza — floating upper right, deepest drift */}
            <div
              className="hero-layer absolute right-[-6%] top-[0%] z-[3] w-[43%] max-w-[236px] sm:right-[-7%] lg:right-[-8%]"
              style={{ '--parallax-x': '40px', '--parallax-y': '28px' }}
            >
              <LazyMotionTag as="div" style={{ y: drift(30) }}>
                <div className="hero-cutout" style={{ '--float-rotate': '8deg', animationDelay: '1.1s' }}>
                  <SmartImage
                    src="/images/hero/hero-pizza.webp"
                    alt="Freshly baked pizza with melted mozzarella"
                    className="aspect-[800/545] w-full"
                    transparent
                    fit="contain"
                    eager
                    sizes="(min-width: 1024px) 236px, 43vw"
                  />
                </div>
              </LazyMotionTag>
            </div>

            {/* Burger — foreground lower left */}
            <div
              className="hero-layer absolute bottom-[1%] left-[-4%] z-[5] w-[47%] max-w-[260px] sm:left-[-3%] lg:left-[-6%]"
              style={{ '--parallax-x': '26px', '--parallax-y': '18px' }}
            >
              <LazyMotionTag as="div" style={{ y: drift(-16) }}>
                <div className="hero-cutout" style={{ '--float-rotate': '-7deg' }}>
                  <SmartImage
                    src="/images/hero/hero-burger.webp"
                    alt="Stacked burger with melted cheese"
                    className="aspect-[700/727] w-full"
                    transparent
                    fit="contain"
                    eager
                    sizes="(min-width: 1024px) 260px, 47vw"
                  />
                </div>
              </LazyMotionTag>
            </div>

            {/* Flame-grilled wrap — foreground lower right */}
            <div
              className="hero-layer absolute bottom-[-3%] right-[-5%] z-[4] w-[45%] max-w-[246px] sm:right-[-6%] lg:right-[-7%]"
              style={{ '--parallax-x': '50px', '--parallax-y': '34px' }}
            >
              <LazyMotionTag as="div" style={{ y: drift(-16) }}>
                <div className="hero-cutout" style={{ '--float-rotate': '5deg', animationDelay: '0.6s' }}>
                  <SmartImage
                    src="/images/hero/hero-wrap.webp"
                    alt="Flame-grilled chicken wrap with peppers"
                    className="aspect-[800/786] w-full"
                    transparent
                    fit="contain"
                    sizes="(min-width: 1024px) 246px, 45vw"
                  />
                </div>
              </LazyMotionTag>
            </div>

            {/* House seal — overlapping the arch's upper left */}
            <div
              className="hero-layer absolute left-[2%] top-[7%] z-[6] sm:left-[3%] lg:left-[1%]"
              style={{ '--parallax-x': '18px', '--parallax-y': '12px' }}
            >
              <div className="" style={{ '--float-rotate': '0deg', animationDelay: '1.8s' }}>
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-forest-deep/95 text-center shadow-[0_24px_40px_-18px_rgba(0,0,0,0.65)] sm:h-28 sm:w-28">
                  <span className="px-2.5 font-display text-[0.82rem] font-semibold italic leading-tight text-gold-light sm:px-3 sm:text-[1.08rem]">
                    Fresh Food
                    <br />· Happy People ·
                  </span>
                </div>
              </div>
            </div>

            {/* Small gold light accents (static) */}
            <span
              className="hero-layer pointer-events-none absolute bottom-[38%] left-[2%] z-[7] hidden h-2 w-2 rounded-full bg-gold-light shadow-[0_0_16px_5px_rgba(226,201,153,0.45)] sm:block"
              style={{ '--parallax-x': '58px', '--parallax-y': '40px' }}
              aria-hidden="true"
            />
            <span
              className="hero-layer pointer-events-none absolute right-[3%] top-[42%] z-[7] hidden h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_14px_4px_rgba(200,166,107,0.45)] sm:block"
              style={{ '--parallax-x': '32px', '--parallax-y': '22px' }}
              aria-hidden="true"
            />
          </div>

          {/* Primary order CTA → secondary CTA */}
          <div className="order-3 mt-9 flex animate-fade-up flex-col gap-3 delay-3 sm:mt-8 sm:flex-row sm:flex-wrap lg:col-start-1 lg:row-start-2 lg:mt-8">
            <Link to="/menu" className="btn btn-gold btn-lg">
              Order now
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/offers" className="btn btn-outline-light btn-lg">
              View meal deals
            </Link>
          </div>

          {/* Practical info */}
          <dl className="glass-dark order-4 mt-8 grid max-w-xl animate-fade-up grid-cols-1 gap-3.5 rounded-[1.3rem] px-4 py-4 delay-4 sm:mt-9 sm:grid-cols-3 sm:gap-4 sm:px-5 sm:py-5 lg:col-start-1 lg:row-start-3">
            <div className="flex items-start gap-2.5">
              <Clock size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-cream/45">Today</dt>
                <dd className="mt-1 text-sm font-semibold text-cream-light">
                  {status.isOpen ? 'Open now' : 'Closed'} · {status.todayHours}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-cream/45">Find us</dt>
                <dd className="mt-1 text-sm font-semibold text-cream-light">25 Mill St, Driffield</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone size={16} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <dt className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-cream/45">Order hotline</dt>
                <dd className="mt-0.5 text-sm font-semibold text-cream-light">
                  <a href={site.phoneHref} className="icon-hover inline-flex items-center py-1 transition hover:text-gold-light">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="relative grid grid-cols-2 gap-x-4 gap-y-5 border-t border-cream/15 py-6 sm:grid-cols-4 sm:gap-0">
          <div className="sm:px-5 sm:first:pl-0">
            <p className="font-display text-3xl font-semibold text-gold-light">{menuItems.length}</p>
            <p className="mt-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream/50 sm:text-[0.68rem]">
              Dishes on the menu
            </p>
          </div>
          <div className="sm:border-l sm:border-cream/12 sm:px-5">
            <p className="font-display text-3xl font-semibold text-gold-light">{categories.length}</p>
            <p className="mt-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream/50 sm:text-[0.68rem]">
              Menu categories
            </p>
          </div>
          <div className="sm:border-l sm:border-cream/12 sm:px-5">
            <p className="font-display text-3xl font-semibold text-gold-light">{offers.length + 1}</p>
            <p className="mt-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream/50 sm:text-[0.68rem]">
              Deals + {munchBoxOptions.length} Munch Box options
            </p>
          </div>
          <div className="sm:border-l sm:border-cream/12 sm:px-5">
            <p className="font-display text-3xl font-semibold text-gold-light">£2.00</p>
            <p className="mt-0.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream/50 sm:text-[0.68rem]">
              Driffield delivery from
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

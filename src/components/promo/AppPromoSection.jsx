import { useState } from 'react';
import { Check, Smartphone, Sparkles } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import { TiltCard } from '../ui/TiltCard';
import { AppPhoneMockup } from '../ui/AppPhoneMockup';
import { APP_PROMO, APP_PROMO_SECTION_ID } from '../../features/appPromo/promoCopy';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Large "mobile app coming soon" promotion that sits just above the footer.
 * The phone visual is built from HTML/CSS and real menu imagery — there are no
 * store links or download buttons because the app is not released yet.
 */
export function AppPromoSection() {
  const [acknowledged, setAcknowledged] = useState(false);
  const isSm = useMediaQuery('(min-width: 640px)');
  const phoneWidth = isSm ? 256 : 204;

  return (
    <section
      id={APP_PROMO_SECTION_ID}
      aria-labelledby="app-coming-soon-heading"
      className="menu-section-anchor surface-forest relative overflow-hidden py-14 sm:py-16 lg:py-20"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="app-promo-glow pointer-events-none absolute right-[-16%] top-1/2 h-[640px] w-[720px] -translate-y-1/2 rounded-full"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-36 bottom-0 h-[360px] w-[360px] rounded-full border border-gold/12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[240px] w-[240px] rounded-full border border-gold/10"
        aria-hidden="true"
      />

      <div className="container-lux relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-gold-light sm:text-[0.64rem]">
              <Smartphone size={13} aria-hidden="true" />
              {APP_PROMO.label}
            </span>
            <h2
              id="app-coming-soon-heading"
              className="mt-5 text-balance text-[2.15rem] leading-[0.98] text-cream-light sm:text-5xl lg:text-[3.3rem] xl:text-[3.7rem]"
            >
              Your Favourite Food,
              <br className="hidden sm:inline" />{' '}
              <em className="font-display italic text-gold-light">One Tap Away.</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">{APP_PROMO.description}</p>

            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
              <button
                type="button"
                onClick={() => setAcknowledged(true)}
                className="btn btn-gold btn-lg w-full min-[420px]:w-auto"
                aria-describedby="app-coming-soon-note"
              >
                {acknowledged ? <Check size={17} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
                {APP_PROMO.cta}
              </button>
              <p id="app-coming-soon-note" className="max-w-xs text-[0.72rem] leading-snug text-cream/55">
                No download links yet — this page will be updated as soon as the app is ready.
              </p>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-4 text-sm font-semibold leading-relaxed text-gold-light transition-opacity duration-500 ${
                acknowledged ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {acknowledged ? 'The app is still in the kitchen — check back here soon.' : ''}
            </p>
          </Reveal>

          <Reveal delay={0.1} variant="scale" y={20} className="relative mx-auto w-full max-w-[400px] sm:max-w-[440px]">
            <div className="relative flex min-h-[420px] items-center justify-center py-4 sm:min-h-[520px]">
              <div className="app-promo-glow pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[70%] max-w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gold/15"
                aria-hidden="true"
              />

              {/* Real food renders peeking from behind the phone */}
              <div
                className="hero-cutout animate-float-soft pointer-events-none absolute -left-2 bottom-8 z-0 hidden w-32 sm:block lg:-left-8 lg:w-40"
                style={{ '--float-rotate': '-8deg', animationDelay: '0.5s' }}
                aria-hidden="true"
              >
                <SmartImage
                  src="/images/hero/hero-wrap.webp"
                  alt=""
                  className="aspect-[800/786] w-full"
                  transparent
                  fit="contain"
                  sizes="(min-width: 1024px) 160px, 128px"
                />
              </div>
              <div
                className="hero-cutout animate-float-soft pointer-events-none absolute right-0 top-4 z-0 hidden w-28 sm:block lg:-right-4 lg:w-36"
                style={{ '--float-rotate': '7deg', animationDelay: '1.3s' }}
                aria-hidden="true"
              >
                <SmartImage
                  src="/images/hero/hero-pizza.webp"
                  alt=""
                  className="aspect-[800/545] w-full"
                  transparent
                  fit="contain"
                  sizes="(min-width: 1024px) 144px, 112px"
                />
              </div>

              <TiltCard max={7} perspective={1400} glare={false} className="relative z-10">
                <AppPhoneMockup width={phoneWidth} float floatDelay="0.2s" />
              </TiltCard>

              <span
                className="animate-float-soft absolute bottom-10 right-1 z-20 hidden rounded-2xl border border-gold/40 bg-forest-deep/90 px-3.5 py-2.5 text-right shadow-[0_20px_36px_-18px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:block lg:right-0"
                style={{ '--float-rotate': '0deg', animationDelay: '0.9s' }}
              >
                <span className="block font-display text-[1.35rem] font-semibold leading-none text-gold-light">Driffield</span>
                <span className="mt-1 block text-[0.52rem] font-bold uppercase tracking-[0.18em] text-cream/65">
                  Made for the app
                </span>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

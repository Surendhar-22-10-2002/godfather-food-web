import { Link } from 'react-router-dom';
import { MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

export function ReviewsPlaceholder() {
  return (
    <section className="relative overflow-hidden bg-cream-light py-14 sm:py-20" aria-labelledby="reviews-heading">
      {/* Soft layered backdrop: forest wash on the left, gold warmth on the right */}
      <div className="ambient-forest pointer-events-none absolute -left-28 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
      <div className="ambient-gold pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full opacity-70 blur-2xl" aria-hidden="true" />

      <div className="container-lux relative">
        <Reveal className="reviews-frame relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-gradient-to-br from-cream via-cream-light/80 to-cream-deep p-1.5 shadow-[0_36px_70px_-42px_rgba(7,81,61,0.55)] sm:rounded-[2.2rem] sm:p-2.5">
          <div className="grain-overlay pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative grid items-center gap-7 rounded-[1.45rem] border border-white/50 bg-cream-light/55 px-4 py-7 backdrop-blur-md sm:gap-8 sm:rounded-[1.8rem] sm:px-9 sm:py-11 lg:grid-cols-[1.08fr_0.92fr] lg:px-12">
            <div>
              <span className="reviews-seal" aria-hidden="true">
                <em>Verified</em>
                <i>reviews only</i>
              </span>
              <span className="eyebrow">Customer reviews</span>
              <h2 id="reviews-heading" className="mt-4 text-balance text-[2.1rem] leading-[1] sm:text-5xl sm:leading-[0.98]">
                Genuine reviews only.
                <br className="hidden sm:inline" />{' '}
                <em className="font-display italic text-gold-deep">Nothing made up.</em>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/70 sm:mt-5 sm:text-[0.98rem]">
                We are setting up a verified review feed for The Godfather Food. Until that is connected, we have not published
                any testimonials, star ratings or review counts here — only real feedback from real customers will appear.
              </p>
              <div className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
                <Link to="/contact" className="btn btn-primary">
                  Contact the team
                </Link>
                <Link to="/menu" className="btn btn-outline">
                  Browse the menu
                </Link>
              </div>
            </div>

            {/* Frosted "quote card" — deliberately empty of reviews until a verified feed is connected */}
            <div className="glass-light relative overflow-hidden rounded-[1.4rem] p-5 sm:rounded-[1.6rem] sm:p-6">
              <span
                className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[8rem] leading-none text-gold/25"
                aria-hidden="true"
              >
                &rdquo;
              </span>
              <span className="relative flex h-12 w-12 items-center justify-center rounded-[1rem] bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_24px_-14px_rgba(7,81,61,0.8)]">
                <MessageSquareQuote size={21} aria-hidden="true" />
              </span>
              <h3 className="relative mt-4 font-display text-[1.7rem] font-semibold leading-tight text-forest sm:text-[1.9rem]">
                Review feed not connected yet
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-charcoal/65">
                No reviews are displayed because no verified review source has been supplied. This section is ready to connect
                to your chosen review provider.
              </p>
              <div className="rule-gold relative my-4" aria-hidden="true" />
              <p className="relative flex items-start gap-2 text-xs font-semibold leading-relaxed text-forest/75">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                We never fabricate testimonials, ratings or customer names.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

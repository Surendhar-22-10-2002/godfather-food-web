import { lazy, Suspense } from 'react';
import { Mail } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { isNewsletterConfigured } from '../../features/newsletter/newsletterService';

// The interactive form (react-hook-form + zod) is only fetched when a mailing
// provider is configured, keeping it out of the home page's initial JS.
const NewsletterForm = lazy(() => import('./NewsletterForm'));

export function NewsletterSignup() {
  return (
    <section
      data-edit-block='{"type":"NEWSLETTER"}'
      className="newsletter-post surface-forest relative overflow-hidden py-14 sm:py-16"
      aria-labelledby="newsletter-heading"
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="postmark" aria-hidden="true">
        <span>
          Driffield
          <br />
          YO25 6TN
          <br />
          Est. 2010
        </span>
      </div>
      <div className="app-promo-glow pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-gold/15"
        aria-hidden="true"
      />
      <div className="container-lux relative">
        <div className="grid items-center gap-7 sm:gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow eyebrow-light">Stay in the loop</span>
            <h2 id="newsletter-heading" className="mt-4 text-balance text-[2.1rem] leading-[1] sm:text-5xl sm:leading-[0.98]">
              Offers, new dishes and
              <br className="hidden sm:inline" />{' '}
              <em className="font-display italic text-gold-light">weekend specials.</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70">
              Join our email list for occasional news from the kitchen. We only send what is worth opening.
            </p>
          </Reveal>

          <Reveal delay={0.1} y={16} className="newsletter-card glass-dark rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-7">
            {!isNewsletterConfigured ? (
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-gold/40 bg-gold/15 text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-tight text-cream-light sm:text-[1.8rem]">
                  Newsletter sign-up is not live yet
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  No mailing provider is connected, so we are not collecting email addresses here. No email has been stored.
                  Call us on{' '}
                  <a href="tel:+441377272632" className="inline-flex min-h-11 items-center font-semibold text-gold-light underline underline-offset-4 sm:min-h-0">
                    01377 272 632
                  </a>{' '}
                  for current offers.
                </p>
              </div>
            ) : (
              <Suspense fallback={<div className="min-h-[188px]" aria-hidden="true" />}>
                <NewsletterForm />
              </Suspense>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

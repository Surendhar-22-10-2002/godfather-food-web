import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { isNewsletterConfigured, subscribeToNewsletter } from '../../features/newsletter/newsletterService';

const schema = z.object({
  email: z.string().trim().min(1, 'Please enter your email address.').email('Please enter a valid email address.'),
});

export function NewsletterSignup() {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { email: '' } });

  const onSubmit = async (values) => {
    setStatus('submitting');
    setServerMessage('');
    try {
      await subscribeToNewsletter(values.email);
      setStatus('success');
      setServerMessage('You are on the list. Keep an eye on your inbox for offers from The Godfather Food.');
      reset();
    } catch (error) {
      setStatus('error');
      setServerMessage(error?.message || 'We could not complete your sign-up. Please try again later.');
    }
  };

  return (
    <section className="surface-forest relative overflow-hidden py-14 sm:py-16" aria-labelledby="newsletter-heading">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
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

          <Reveal delay={0.1} y={16} className="glass-dark rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-7">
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
            ) : status === 'success' ? (
              <div role="status" aria-live="polite">
                <span className="animate-badge-pop flex h-11 w-11 items-center justify-center rounded-full bg-gold text-charcoal">
                  <CheckCircle2 size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-tight text-cream-light sm:text-[1.8rem]">
                  You&apos;re on the list.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">{serverMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <label htmlFor="newsletter-email" className="block text-[0.68rem] font-bold uppercase tracking-[0.18em] text-gold-light">
                  Email address
                </label>
                <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
                  <input
                    id="newsletter-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="field-input flex-1 !border-cream/20 !bg-cream-light/95"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
                    {...register('email')}
                  />
                  <button type="submit" className="btn btn-gold w-full shrink-0 sm:w-auto" disabled={status === 'submitting'}>
                    <Send size={15} aria-hidden="true" />
                    {status === 'submitting' ? 'Joining…' : 'Join the list'}
                  </button>
                </div>
                {errors.email && (
                  <p id="newsletter-email-error" className="field-error !text-gold-light" role="alert">
                    {errors.email.message}
                  </p>
                )}
                {status === 'error' && (
                  <p className="mt-3 rounded-xl border border-red-300/40 bg-red-950/25 px-3 py-2.5 text-xs leading-relaxed text-red-100" role="alert">
                    {serverMessage}
                  </p>
                )}
                <p className="mt-3 text-[0.7rem] leading-relaxed text-cream/50">
                  By signing up you agree to receive occasional email updates. You can unsubscribe at any time.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

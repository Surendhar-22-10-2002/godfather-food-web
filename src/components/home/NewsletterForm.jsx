import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Send } from 'lucide-react';
import { subscribeToNewsletter } from '../../features/newsletter/newsletterService';

const schema = z.object({
  email: z.string().trim().min(1, 'Please enter your email address.').email('Please enter a valid email address.'),
});

/**
 * Interactive newsletter form, split into its own lazily-loaded chunk so the
 * form library and validation schema never download until a mailing provider
 * is configured and the section is rendered.
 */
export default function NewsletterForm() {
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

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite">
        <span className="animate-badge-pop flex h-11 w-11 items-center justify-center rounded-full bg-gold text-charcoal">
          <CheckCircle2 size={21} aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-[1.65rem] font-semibold leading-tight text-cream-light sm:text-[1.8rem]">
          You&apos;re on the list.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-cream/70">{serverMessage}</p>
      </div>
    );
  }

  return (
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
  );
}

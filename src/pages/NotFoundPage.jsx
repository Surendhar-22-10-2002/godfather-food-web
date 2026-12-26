import { Link } from 'react-router-dom';
import { ArrowRight, Home, Phone } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../features/menu/data/site';

export default function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found. Explore the menu or call The Godfather Food, Driffield.',
    path: '/404',
  });

  return (
    <div className="surface-forest relative flex min-h-[70svh] items-center overflow-hidden">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="app-promo-glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full border border-gold/15" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[280px] w-[280px] rounded-full border border-gold/10" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[22%] top-14 hidden h-2 w-2 rounded-full bg-gold/70 shadow-[0_0_18px_6px_rgba(200,166,107,0.35)] lg:block" aria-hidden="true" />
      <div className="notfound-plate" aria-hidden="true" />
      <span className="notfound-edge hidden xl:block" aria-hidden="true">
        Error 404 · Off the menu
      </span>
      <div className="container-lux relative z-10 py-16 text-center sm:py-20">
        <p className="bg-gradient-to-b from-gold-light via-gold to-gold-deep bg-clip-text font-display text-[7rem] font-semibold leading-none text-transparent drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)] sm:text-[10rem]">404</p>
        <span className="eyebrow eyebrow-light justify-center">Page not found</span>
        <h1 className="mx-auto mt-5 max-w-2xl text-balance text-4xl leading-[0.98] text-cream-light sm:text-5xl">
          Looks like this dish is not on the menu.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cream/70">
          The page you were looking for may have moved or no longer exists. Head back to the menu to find something delicious,
          or call us and we will help.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-gold">
            <Home size={16} aria-hidden="true" />
            Back to home
          </Link>
          <Link to="/menu" className="btn btn-outline-light">
            Browse the menu
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href={site.phoneHref} className="btn btn-outline-light">
            <Phone size={15} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

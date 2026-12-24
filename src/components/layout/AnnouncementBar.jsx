import { Clock, Phone } from 'lucide-react';
import { site, getOpeningStatus } from '../../features/menu/data/site';

export function AnnouncementBar() {
  const status = getOpeningStatus();
  // Phones get a shorter "3:30–11 PM" style range so the status never truncates next to the phone number.
  const compactHours = status.todayHours
    .replace(/:00 /g, ' ')
    .replace(/ (AM|PM) – /, '–')
    .replace(/ (AM|PM)$/, '$1');
  return (
    <div className="relative z-50 hidden bg-forest-deep text-cream-light lg:block">
      <div className="container-lux flex h-[38px] items-center justify-between gap-3 text-[0.68rem] font-semibold tracking-[0.05em] sm:gap-4 sm:text-[0.72rem]">
        <p className="flex min-w-0 items-center gap-2">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${status.isOpen ? 'bg-gold-light' : 'bg-cream/40'}`}
            aria-hidden="true"
          />
          <span className="truncate">
            <span className="text-gold-light">{status.label}</span>
            <span className="mx-1.5 text-cream/35 sm:mx-2">·</span>
            <span className="sm:hidden">{compactHours}</span>
            <span className="hidden sm:inline">
              <Clock size={12} className="mr-1 inline" aria-hidden="true" />
              Today {status.todayHours}
            </span>
          </span>
        </p>
        <p className="hidden items-center gap-2 text-cream/80 md:flex">
          <span>Free garlic bread on orders over £20 — on request only</span>
          <span className="text-cream/35">·</span>
          <a href={site.phoneHref} className="inline-flex items-center gap-1.5 text-gold-light transition hover:text-white">
            <Phone size={12} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </p>
        <a
          href={site.phoneHref}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap text-gold-light md:hidden"
          aria-label={`Call The Godfather Food on ${site.phoneDisplay}`}
        >
          <Phone size={12} aria-hidden="true" />
          {site.phoneDisplay}
        </a>
      </div>
    </div>
  );
}

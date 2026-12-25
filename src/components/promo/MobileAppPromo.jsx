import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { ArrowRight, Smartphone, X } from 'lucide-react';
import { AppPhoneMockup } from '../ui/AppPhoneMockup';
import { APP_PROMO, APP_PROMO_SECTION_ID } from '../../features/appPromo/promoCopy';
import { dismissAppPromo, isAppPromoDismissed } from '../../features/appPromo/promoStorage';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useUIStore } from '../../stores/uiStore';

const EASE = [0.22, 1, 0.36, 1];

// Not on initial load: either a relaxed 9s dwell or an engaged scroll after 3.5s.
const SHOW_DELAY_MS = 9000;
const ENGAGE_DELAY_MS = 3500;
const ENGAGE_SCROLL_PX = 560;

// Stay out of the way on focused ordering flows.
const HIDDEN_PREFIXES = ['/checkout', '/order-confirmation', '/cart'];

function isHiddenRoute(pathname) {
  return HIDDEN_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/**
 * Compact, dismissible "mobile app coming soon" popup. Appears once per page
 * load after a delay or scroll engagement, sits above the mobile dock (or in
 * the bottom-right corner on desktop), hides while any overlay/quick view is
 * open and remembers a dismissal in localStorage.
 */
export function MobileAppPromo() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);
  const lastPathRef = useRef(pathname);

  const overlayOpen = useUIStore(
    (s) =>
      s.isCartOpen ||
      s.isMobileMenuOpen ||
      s.isAreaPickerOpen ||
      Boolean(s.quickViewItemId) ||
      Boolean(s.addedNotice),
  );
  const hiddenRoute = isHiddenRoute(pathname);
  const suppressed = hiddenRoute || overlayOpen;

  const isSm = useMediaQuery('(min-width: 640px)');
  const is380 = useMediaQuery('(min-width: 380px)');
  const phoneWidth = isSm ? 124 : is380 ? 108 : 92;

  // Once it has appeared, a route change puts it away for the rest of this page
  // load so it never follows the visitor from page to page.
  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    if (shownRef.current) setVisible(false);
  }, [pathname]);

  useEffect(() => {
    if (shownRef.current || suppressed) return undefined;
    if (isAppPromoDismissed()) return undefined;

    const startedAt = Date.now();
    let timer = 0;

    const cleanup = () => {
      if (timer) window.clearTimeout(timer);
      timer = 0;
      window.removeEventListener('scroll', onScroll);
    };

    const reveal = () => {
      if (shownRef.current) return;
      shownRef.current = true;
      cleanup();
      setVisible(true);
    };

    const onScroll = () => {
      if (shownRef.current) return;
      if (Date.now() - startedAt < ENGAGE_DELAY_MS) return;
      if (window.scrollY > ENGAGE_SCROLL_PX) reveal();
    };

    timer = window.setTimeout(reveal, SHOW_DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cleanup();
    };
  }, [suppressed]);

  const dismiss = () => {
    setVisible(false);
    dismissAppPromo();
  };

  const open = visible && !suppressed;

  return (
    <LazyAnimatePresence>
      {open && (
        <LazyMotionTag
          key="app-promo-popup"
          as="aside"
          aria-labelledby="app-promo-popup-title"
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.46, ease: EASE }}
          className="fixed inset-x-3 bottom-[calc(var(--bottom-nav-offset)+0.75rem)] z-[55] mx-auto max-w-[27rem] lg:inset-x-auto lg:bottom-24 lg:right-6 lg:mx-0 lg:w-[430px] lg:max-w-none"
        >
          <div className="relative rounded-[1.6rem] border border-gold/45 bg-forest text-cream-light shadow-[0_34px_70px_-24px_rgba(0,0,0,0.7)]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
              <div className="grain-overlay absolute inset-0 opacity-25" />
              <div className="app-promo-glow absolute -right-16 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full" />
              <div className="absolute -left-10 -top-12 h-32 w-32 rounded-full border border-gold/15" />
            </div>

            {/* Close sits just outside the top-right corner so it never covers the phone preview */}
            <button
              type="button"
              onClick={dismiss}
              aria-label="Close mobile app announcement"
              className="icon-hover absolute -right-2 -top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-cream-light text-forest shadow-[0_12px_24px_-10px_rgba(0,0,0,0.6)] transition hover:bg-cream active:scale-95"
            >
              <X size={17} aria-hidden="true" />
            </button>

            <div className="relative flex items-center gap-3 p-3.5 pr-3 sm:gap-4 sm:p-4 sm:pr-4">
              <div className="min-w-0 flex-1 pl-1">
                <span className="inline-flex items-center gap-1.5 text-[0.55rem] font-extrabold uppercase leading-tight tracking-[0.17em] text-gold-light sm:text-[0.6rem]">
                  <Smartphone size={12} className="shrink-0" aria-hidden="true" />
                  {APP_PROMO.label}
                </span>
                <h2
                  id="app-promo-popup-title"
                  className="mt-1.5 font-display text-[1.35rem] font-semibold leading-[0.98] text-cream-light sm:text-[1.6rem]"
                >
                  Your Favourite Food, One Tap Away.
                </h2>
                <p className="mt-1.5 text-[0.73rem] leading-relaxed text-cream/75 sm:text-[0.8rem]">
                  {APP_PROMO.description}
                </p>
                <a
                  href={`#${APP_PROMO_SECTION_ID}`}
                  onClick={dismiss}
                  className="btn btn-gold btn-sm mt-3 !min-h-10 !px-4 !text-[0.68rem]"
                >
                  {APP_PROMO.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>

              <div className="relative shrink-0 self-center pr-1" aria-hidden="true">
                <div className="app-promo-glow absolute -inset-4 rounded-full" />
                <AppPhoneMockup width={phoneWidth} float floatDelay="0.2s" showChip={false} className="relative" />
              </div>
            </div>
          </div>
        </LazyMotionTag>
      )}
    </LazyAnimatePresence>
  );
}

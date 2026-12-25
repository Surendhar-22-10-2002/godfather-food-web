import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { ArrowRight, Clock, MapPin, Phone, ShoppingBag, User, X } from 'lucide-react';
import { useSelector } from 'react-redux';
import { BrandLogo } from '../ui/BrandLogo';
import { selectCartCount } from '../../features/cart/cartSlice';
import { navLinks, site } from '../../features/menu/data/site';
import { useUIStore } from '../../stores/uiStore';
import { useDialogBehaviour } from '../../hooks/useDialogBehaviour';

const EASE = [0.22, 1, 0.36, 1];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

/**
 * Nav row shared by all links so active / inactive styling stays consistent.
 * Active links become a filled forest card with a gold number chip; inactive
 * links are quiet cream rows that darken on hover/focus.
 */
function NavRow({ to, label, index, icon: Icon, end = false, onNavigate }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `group flex min-h-[58px] items-center gap-3.5 rounded-2xl border px-3.5 py-2.5 transition-[background-color,border-color,box-shadow,transform] duration-300 sm:min-h-[62px] sm:px-4 ${
          isActive
            ? 'border-forest/20 bg-gradient-to-br from-forest to-forest-deep text-cream-light shadow-[0_18px_32px_-22px_rgba(7,81,61,0.75)]'
            : 'border-forest/8 bg-white/45 text-forest hover:border-forest/15 hover:bg-white/80'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-sans text-[0.6rem] font-extrabold tracking-[0.06em] transition-colors ${
              isActive
                ? 'border-gold/60 bg-gold text-charcoal'
                : 'border-forest/10 bg-cream text-gold-deep'
            }`}
            aria-hidden="true"
          >
            {Icon ? <Icon size={15} /> : String(index + 1).padStart(2, '0')}
          </span>
          <span
            className={`min-w-0 flex-1 truncate font-display text-[1.72rem] font-semibold leading-none tracking-[-0.01em] sm:text-[1.9rem] ${
              isActive ? 'italic text-cream-light' : 'text-forest'
            }`}
          >
            {label}
          </span>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
              isActive
                ? 'bg-cream/10 text-gold-light'
                : 'text-forest/35 group-hover:text-forest group-focus-visible:text-forest'
            }`}
            aria-hidden="true"
          >
            <ArrowRight size={15} />
          </span>
        </>
      )}
    </NavLink>
  );
}

/**
 * Premium full-screen (phones) / slide-in (tablets) navigation panel.
 * Light editorial "menu card" theme: cream paper, forest ink, gold accents
 * and a deep-green contact card. Slides from the right, staggers the links in,
 * locks scroll and traps focus through useDialogBehaviour, and closes on link
 * selection.
 *
 * Uses lazy motion components so framer-motion loads on demand.
 */
export function MobileNav() {
  const isOpen = useUIStore((s) => s.isMobileMenuOpen);
  const close = useUIStore((s) => s.closeMobileMenu);
  const openCart = useUIStore((s) => s.openCart);
  const cartCount = useSelector(selectCartCount);
  const panelRef = useRef(null);
  useDialogBehaviour(isOpen, close, panelRef);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <LazyAnimatePresence>
      {isOpen && (
        <LazyMotionTag
          as="div"
          className="fixed inset-0 z-[95] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <div className="modal-backdrop absolute inset-0" onClick={close} aria-hidden="true" />
          <LazyMotionTag
            ref={panelRef}
            as="div"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: EASE }}
            className="absolute inset-y-0 right-0 flex h-[100dvh] w-full max-w-[26rem] flex-col overflow-hidden border-l border-gold/25 bg-cream-light text-forest shadow-[-30px_0_80px_-30px_rgba(4,57,43,0.65)] sm:w-[86vw] sm:rounded-l-[1.75rem]"
          >
            {/* Decorative cream-paper texture + gold rings */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fdfaf4] via-cream-light to-cream"
              aria-hidden="true"
            />
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-gold/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full border border-gold/25"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-10 top-36 h-52 w-52 rounded-full border border-forest/8"
              aria-hidden="true"
            />

            {/* Top bar */}
            <div className="pt-safe relative z-10 flex shrink-0 items-center justify-between gap-4 px-5 pb-3 sm:px-7">
              <Link to="/" onClick={close} className="flex min-w-0 items-center gap-3" aria-label="The Godfather Food — home">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/60 bg-forest shadow-[0_8px_18px_-10px_rgba(7,81,61,0.7)] sm:h-11 sm:w-11">
                  <BrandLogo sizes="(min-width: 640px) 44px, 40px" eager />
                </span>
                <span className="min-w-0 leading-none">
                  <span className="block truncate font-display text-[1.5rem] font-semibold tracking-[-0.01em] text-forest sm:text-[1.65rem]">
                    The Godfather
                  </span>
                  <span className="mt-1 block text-[0.56rem] font-bold uppercase tracking-[0.28em] text-gold-deep">
                    Driffield · Est. 2010
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={close}
                className="icon-btn !h-11 !w-11"
                aria-label="Close navigation menu"
                data-autofocus
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable middle */}
            <div className="scroll-contain scroll-thin relative z-10 flex-1 overflow-y-auto overscroll-contain px-5 pb-5 pt-2 sm:px-7">
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow !text-[0.62rem]">Menu</span>
                <span className="text-[0.58rem] font-bold uppercase tracking-[0.22em] text-forest/35">
                  25 Mill St · Driffield
                </span>
              </div>

              <LazyMotionTag
                as="nav"
                aria-label="Mobile navigation"
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="mt-3"
              >
                <ul className="space-y-2">
                  {navLinks.map((link, index) => (
                    <LazyMotionTag as="li" key={link.to} variants={itemVariants}>
                      <NavRow
                        to={link.to}
                        label={link.label}
                        index={index}
                        end={link.to === '/'}
                        onNavigate={close}
                      />
                    </LazyMotionTag>
                  ))}
                  <LazyMotionTag as="li" variants={itemVariants}>
                    <NavRow to="/account" label="Account" index={5} icon={User} onNavigate={close} />
                  </LazyMotionTag>
                </ul>
              </LazyMotionTag>

              {/* Deep-green contact card */}
              <LazyMotionTag
                as="div"
                variants={itemVariants}
                initial="hidden"
                animate="show"
                transition={{ delay: 0.35 }}
                className="relative mt-5 overflow-hidden rounded-[1.4rem] border border-forest/15 bg-gradient-to-br from-forest via-forest to-forest-deep p-4 text-cream-light shadow-[0_22px_40px_-26px_rgba(7,81,61,0.85)] sm:p-5"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full border border-gold/20"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 grain-overlay opacity-25"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="block text-[0.58rem] font-bold uppercase tracking-[0.26em] text-gold-light">
                    Call or visit
                  </span>
                  <a
                    href={site.phoneHref}
                    className="icon-hover mt-1.5 inline-flex min-h-11 items-center gap-2.5 font-display text-[1.65rem] font-semibold leading-none text-cream-light sm:text-[1.8rem]"
                  >
                    <Phone size={17} className="shrink-0 text-gold" aria-hidden="true" />
                    {site.phoneDisplay}
                  </a>
                  <p className="mt-1 flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-cream/75">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    {site.address}
                  </p>
                  <div className="mt-3 space-y-1.5 border-t border-cream/12 pt-3 text-[0.76rem] leading-relaxed text-cream/70">
                    {site.hours.map((h) => (
                      <p key={h.label} className="flex items-start gap-2.5">
                        <Clock size={14} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-cream-light">{h.days}:</strong> {h.opens} – {h.closes}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>
              </LazyMotionTag>
            </div>

            {/* Fixed bottom actions */}
            <div className="safe-bottom-gap relative z-10 shrink-0 border-t border-forest/10 bg-cream-light/90 px-5 pt-3.5 backdrop-blur-md sm:px-7">
              <div className="grid gap-2.5">
                <Link to="/menu" onClick={close} className="btn btn-gold btn-lg w-full">
                  Order now
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="btn btn-outline w-full"
                  onClick={() => {
                    close();
                    openCart();
                  }}
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  View basket ({cartCount})
                </button>
              </div>
            </div>
          </LazyMotionTag>
        </LazyMotionTag>
      )}
    </LazyAnimatePresence>,
    document.body,
  );
}

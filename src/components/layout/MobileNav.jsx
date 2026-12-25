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
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.14 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
};

/**
 * Premium full-screen (phones) / slide-in (tablets) navigation panel.
 * Slides from the right, staggers the links in, locks scroll and traps focus
 * through useDialogBehaviour, and closes on link selection.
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
            className="surface-forest absolute inset-y-0 right-0 flex h-[100dvh] w-full max-w-[26rem] flex-col overflow-hidden shadow-2xl sm:w-[86vw] sm:rounded-l-[1.75rem]"
          >
            <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full border border-gold/15"
              aria-hidden="true"
            />

            {/* Top bar */}
            <div className="pt-safe relative z-10 flex shrink-0 items-center justify-between gap-4 px-5 pb-4 sm:px-7">
              <Link to="/" onClick={close} className="flex min-w-0 items-center gap-3" aria-label="The Godfather Food — home">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-forest-deep">
                  <BrandLogo sizes="40px" eager />
                </span>
                <span className="min-w-0 leading-none">
                  <span className="block truncate font-display text-[1.5rem] font-semibold text-cream-light">The Godfather</span>
                  <span className="mt-1 block text-[0.56rem] font-bold uppercase tracking-[0.28em] text-gold-light">
                    Driffield · Est. 2010
                  </span>
                </span>
              </Link>
              <button
                type="button"
                onClick={close}
                className="icon-hover inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream/25 bg-cream/10 text-cream-light transition hover:border-gold/60 hover:bg-cream/15 active:scale-95"
                aria-label="Close navigation menu"
                data-autofocus
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable middle */}
            <div className="scroll-contain scroll-thin relative z-10 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-2 sm:px-7">
              <span className="eyebrow eyebrow-light !text-[0.64rem]">Menu</span>
              <LazyMotionTag
                as="nav"
                aria-label="Mobile navigation"
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="mt-4"
              >
                <ul>
                  {navLinks.map((link, index) => (
                    <LazyMotionTag
                      as="li"
                      key={link.to}
                      variants={itemVariants}
                      className="border-b border-cream/12"
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={close}
                        className={({ isActive }) =>
                          `icon-hover group flex min-h-[60px] items-center justify-between gap-4 py-3 font-display text-[2.05rem] font-semibold leading-none transition-colors sm:text-[2.3rem] ${
                            isActive ? 'text-gold-light' : 'text-cream-light'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex min-w-0 items-center gap-3">
                              {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />}
                              <span className={isActive ? 'italic' : undefined}>{link.label}</span>
                            </span>
                            <span
                              className={`flex shrink-0 items-center gap-2 font-sans text-[0.64rem] font-bold tracking-[0.2em] ${
                                isActive ? 'text-gold-light' : 'text-cream/35'
                              }`}
                            >
                              0{index + 1}
                              <ArrowRight
                                size={14}
                                className={`text-gold-light transition-opacity duration-300 group-focus-visible:opacity-100 group-hover:opacity-100 ${
                                  isActive ? 'opacity-100' : 'opacity-0'
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </>
                        )}
                      </NavLink>
                    </LazyMotionTag>
                  ))}
                  <LazyMotionTag as="li" variants={itemVariants} className="border-b border-cream/12">
                    <NavLink
                      to="/account"
                      onClick={close}
                      className={({ isActive }) =>
                        `icon-hover group flex min-h-[60px] items-center justify-between gap-4 py-3 font-display text-[2.05rem] font-semibold leading-none transition-colors sm:text-[2.3rem] ${
                          isActive ? 'text-gold-light' : 'text-cream-light'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex min-w-0 items-center gap-3">
                            {isActive && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />}
                            <span className={isActive ? 'italic' : undefined}>Account</span>
                          </span>
                          <span
                            className={`flex shrink-0 items-center gap-2 font-sans text-[0.64rem] font-bold tracking-[0.2em] ${
                              isActive ? 'text-gold-light' : 'text-cream/35'
                            }`}
                          >
                            <User size={15} className="text-gold-light" aria-hidden="true" />
                          </span>
                        </>
                      )}
                    </NavLink>
                  </LazyMotionTag>
                </ul>
              </LazyMotionTag>

              <LazyMotionTag
                as="div"
                variants={itemVariants}
                initial="hidden"
                animate="show"
                transition={{ delay: 0.4 }}
                className="mt-7 space-y-3.5 text-sm text-cream/75"
              >
                <a href={site.phoneHref} className="icon-hover flex min-h-11 items-center gap-3 font-display text-[1.55rem] font-semibold leading-none text-cream-light">
                  <Phone size={17} className="shrink-0 text-gold" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
                <p className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  {site.address}
                </p>
                {site.hours.map((h) => (
                  <p key={h.label} className="flex items-start gap-3">
                    <Clock size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-cream-light">{h.days}:</strong> {h.opens} – {h.closes}
                    </span>
                  </p>
                ))}
              </LazyMotionTag>
            </div>

            {/* Fixed bottom actions */}
            <div className="safe-bottom-gap relative z-10 shrink-0 border-t border-cream/12 bg-forest-deep/55 px-5 pt-4 backdrop-blur-md sm:px-7">
              <div className="grid gap-2.5">
                <Link to="/menu" onClick={close} className="btn btn-gold btn-lg w-full">
                  Order now
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-light w-full"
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

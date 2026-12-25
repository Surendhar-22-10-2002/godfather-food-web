import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { BadgePercent, Compass, Home, ShoppingBag, User } from 'lucide-react';
import { selectCartCount } from '../../features/cart/cartSlice';
import { useUIStore } from '../../stores/uiStore';

const EASE = [0.22, 1, 0.36, 1];

const tabs = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/menu', label: 'Explore', icon: Compass },
  { to: '/offers', label: 'Offers', icon: BadgePercent },
  { to: '/cart', label: 'Cart', icon: ShoppingBag, showBadge: true },
  { to: '/account', label: 'Account', icon: User, also: ['/about', '/contact'] },
];

function matchesTab(tab, pathname) {
  if (tab.end) return pathname === '/';
  return [tab.to, ...(tab.also || [])].some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

/**
 * Floating liquid-glass dock for the mobile/tablet app shell (< 1024px).
 * Hidden on focused flows (checkout, order confirmation) and whenever a modal
 * or drawer owns the screen (quick view, cart drawer, navigation, area picker).
 *
 * Uses lazy motion components so framer-motion loads on demand.
 */
export function BottomNav() {
  const { pathname } = useLocation();
  const cartCount = useSelector(selectCartCount);
  const isCartOpen = useUIStore((s) => s.isCartOpen);
  const isMobileMenuOpen = useUIStore((s) => s.isMobileMenuOpen);
  const isAreaPickerOpen = useUIStore((s) => s.isAreaPickerOpen);
  const quickViewItemId = useUIStore((s) => s.quickViewItemId);

  const focusedRoute = pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  const visible = !focusedRoute && !isCartOpen && !isMobileMenuOpen && !isAreaPickerOpen && !quickViewItemId;

  return (
    <LazyAnimatePresence>
      {visible && (
        <LazyMotionTag
          key="bottom-nav"
          as="nav"
          aria-label="App navigation"
          initial={{ y: '160%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '160%', opacity: 0 }}
          transition={{ duration: 0.48, ease: EASE }}
          className="site-vt-dock liquid-glass fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+var(--bottom-nav-gap))] z-[60] mx-auto h-[var(--bottom-nav-height)] w-[calc(100%-1.5rem)] max-w-[27rem] rounded-full p-1.5 lg:hidden"
        >
          <ul className="grid h-full grid-cols-5 items-center">
            {tabs.map((tab) => {
              const active = matchesTab(tab, pathname);
              const Icon = tab.icon;
              return (
                <li key={tab.to} className="h-full">
                  <Link
                    to={tab.to}
                    aria-current={active ? 'page' : undefined}
                    data-cart-target={tab.showBadge ? 'cart' : undefined}
                    className="icon-hover group relative flex h-full flex-col items-center justify-center gap-1 rounded-full text-[0.64rem] font-semibold tracking-[-0.005em] transition-colors duration-300 ease-lux active:bg-forest/5"
                  >
                    <span
                      data-cart-icon={tab.showBadge ? true : undefined}
                      className="relative flex h-7 w-12 items-center justify-center"
                    >
                      {active && (
                        <LazyMotionTag
                          as="span"
                          layoutId="bottom-nav-active"
                          className="absolute inset-0 rounded-full bg-forest shadow-[0_10px_18px_-10px_rgba(7,81,61,0.9)]"
                          transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.9 }}
                          aria-hidden="true"
                        />
                      )}
                      <Icon
                        size={18}
                        strokeWidth={active ? 2.3 : 2}
                        className={`relative z-10 transition duration-300 ease-lux group-active:scale-90 ${
                          active ? 'text-gold-light' : 'text-charcoal/55 group-hover:text-forest'
                        }`}
                        aria-hidden="true"
                      />
                      {tab.showBadge && cartCount > 0 && (
                        <LazyMotionTag
                          as="span"
                          key={cartCount}
                          initial={{ scale: 0.6, opacity: 0.6 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.28, ease: EASE }}
                          className="absolute -right-0.5 -top-1 z-20 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-extrabold leading-none text-charcoal shadow-[0_4px_10px_-4px_rgba(168,134,75,0.8)] ring-2 ring-white/90"
                          aria-hidden="true"
                        >
                          {cartCount}
                        </LazyMotionTag>
                      )}
                    </span>
                    <span
                      className={`leading-none transition-colors duration-300 ease-lux ${
                        active ? 'font-bold text-forest' : 'text-charcoal/55 group-hover:text-forest'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </LazyMotionTag>
      )}
    </LazyAnimatePresence>
  );
}

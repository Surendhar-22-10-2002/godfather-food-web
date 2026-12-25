import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LazyMotionTag } from '../ui/LazyMotionTag';
import { LazyAnimatePresence } from '../ui/LazyAnimatePresence';
import { Check } from 'lucide-react';
import { useUIStore } from '../../stores/uiStore';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Compact, single-instance confirmation bar for the mobile app shell. Sits
 * above the bottom navigation, announces itself politely, and auto-dismisses.
 * On desktop (>= 1024px) the existing drawer/inline feedback is kept instead.
 *
 * Uses lazy motion components so framer-motion loads on demand.
 */
export function AddedToCartBar() {
  const { pathname } = useLocation();
  const notice = useUIStore((s) => s.addedNotice);
  const dismissAdded = useUIStore((s) => s.dismissAdded);
  const overlayOpen = useUIStore(
    (s) => s.isCartOpen || s.isMobileMenuOpen || s.isAreaPickerOpen || Boolean(s.quickViewItemId),
  );

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => dismissAdded(notice.id), 3200);
    return () => window.clearTimeout(timer);
  }, [notice, dismissAdded]);

  const onCartRoute =
    pathname.startsWith('/cart') || pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  const show = Boolean(notice) && !onCartRoute && !overlayOpen;

  return (
    <LazyAnimatePresence>
      {show && (
        <LazyMotionTag
          key={notice.id}
          as="div"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--bottom-nav-offset)+0.65rem)] z-[58] px-4 lg:hidden"
        >
          <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2.5 rounded-[1.2rem] border border-gold/40 bg-gradient-to-br from-forest-soft to-forest-deep px-3 py-2.5 text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_22px_44px_-20px_rgba(4,57,43,0.85)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-light/40 bg-gold/20 text-gold-light">
              <Check size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.78rem] font-bold leading-tight">Item added to your cart</p>
              <p className="truncate text-[0.68rem] leading-snug text-cream/65">
                {notice.quantity > 1 ? `${notice.quantity} × ` : ''}
                {notice.name}
              </p>
            </div>
            <Link
              to="/cart"
              onClick={() => dismissAdded(notice.id)}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-gold-light/60 bg-gradient-to-b from-gold-light to-gold px-3.5 text-[0.68rem] font-extrabold uppercase tracking-[0.06em] text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] transition active:scale-95"
            >
              View Cart
            </Link>
          </div>
        </LazyMotionTag>
      )}
    </LazyAnimatePresence>
  );
}

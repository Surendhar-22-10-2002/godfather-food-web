import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingBag } from 'lucide-react';
import { selectCartCount } from '../../features/cart/cartSlice';
import { useUIStore } from '../../stores/uiStore';

/**
 * Sticky floating basket button for desktop (lg+). Keeps the cart out of the
 * header and anchored to the bottom-right corner so it stays reachable while
 * scrolling. Acts as the fly-to-cart target on desktop; phones/tablets keep the
 * Cart tab in the bottom navigation dock.
 */
export function FloatingCart() {
  const { pathname } = useLocation();
  const cartCount = useSelector(selectCartCount);
  const cartArrivalSeq = useUIStore((s) => s.cartArrivalSeq);
  const openCart = useUIStore((s) => s.openCart);

  const hiddenRoute =
    pathname.startsWith('/cart') || pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  if (hiddenRoute) return null;

  const cartLabel = `Open basket, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`;

  return (
    <button
      type="button"
      onClick={openCart}
      data-cart-target="cart"
      className="site-vt-cart icon-hover fixed bottom-6 right-6 z-[58] hidden items-center gap-2.5 rounded-full border border-gold/55 bg-gradient-to-br from-forest-soft to-forest-deep py-2.5 pl-4 pr-3 text-sm font-bold tracking-[-0.01em] text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_22px_44px_-18px_rgba(4,57,43,0.85)] transition duration-300 ease-lux hover:border-gold-light/70 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_26px_50px_-18px_rgba(4,57,43,0.95)] active:scale-[0.97] lg:inline-flex"
      aria-label={cartLabel}
    >
      <span
        key={cartArrivalSeq}
        data-cart-icon
        className={`relative inline-flex items-center justify-center ${cartArrivalSeq > 0 ? 'cart-bag-arrive' : ''}`}
        aria-hidden="true"
      >
        {cartArrivalSeq > 0 && <span className="cart-bag-glow" aria-hidden="true" />}
        <ShoppingBag size={18} className="relative z-10 text-gold-light" aria-hidden="true" />
      </span>
      <span>Cart</span>
      <span
        key={cartCount}
        className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[0.75rem] font-extrabold tabular-nums transition-colors ${
          cartCount > 0 ? 'animate-badge-pop bg-gold text-charcoal' : 'bg-cream/15 text-cream-light ring-1 ring-cream/25'
        }`}
        aria-hidden="true"
      >
        {cartCount}
      </span>
    </button>
  );
}

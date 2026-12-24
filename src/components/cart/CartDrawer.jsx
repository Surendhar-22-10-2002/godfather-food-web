import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Drawer } from '../ui/Drawer';
import { CartLineItem } from './CartLineItem';
import { FreebiesPanel } from './FreebiesPanel';
import {
  selectCartCount,
  selectCartLines,
  selectDiscount,
  selectGoodsSubtotal,
  selectPaidSubtotal,
} from '../../features/cart/cartSlice';
import { MIN_ORDER_DELIVERY } from '../../features/menu/data/delivery';
import { formatPrice } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';

export function CartDrawer() {
  const isOpen = useUIStore((s) => s.isCartOpen);
  const closeCart = useUIStore((s) => s.closeCart);
  const lines = useSelector(selectCartLines);
  const cartCount = useSelector(selectCartCount);
  const paidSubtotal = useSelector(selectPaidSubtotal);
  const goodsSubtotal = useSelector(selectGoodsSubtotal);
  const discount = useSelector(selectDiscount);

  const isEmpty = lines.length === 0;
  const deliveryGap = Math.max(0, MIN_ORDER_DELIVERY - paidSubtotal);

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      title="Your order"
      eyebrow={`Basket · ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
      footer={
        isEmpty ? null : (
          <div className="space-y-3">
            <div className="space-y-1.5 text-sm">
              {discount > 0 && (
                <>
                  <div className="flex items-center justify-between text-charcoal/65">
                    <span>Goods subtotal</span>
                    <span className="tabular-nums">{formatPrice(goodsSubtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold text-gold-deep">
                    <span>Complimentary voucher</span>
                    <span className="tabular-nums">−{formatPrice(discount)}</span>
                  </div>
                </>
              )}
              <div className="flex items-baseline justify-between border-t border-forest/10 pt-3 text-forest">
                <span className="text-sm font-extrabold uppercase tracking-[0.08em]">Subtotal</span>
                <span className="font-display text-[1.9rem] font-semibold leading-none tabular-nums">{formatPrice(paidSubtotal)}</span>
              </div>
              <p className="text-xs leading-relaxed text-charcoal/55">
                Delivery charge is calculated at checkout. Delivery minimum {formatPrice(MIN_ORDER_DELIVERY)}.
              </p>
            </div>
            {deliveryGap > 0 && (
              <p className="rounded-[0.95rem] border border-gold/40 bg-gradient-to-br from-gold/20 to-gold/8 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                Add <strong className="text-forest">{formatPrice(deliveryGap)}</strong> more to qualify for delivery. Collection has
                no minimum order.
              </p>
            )}
            <Link to="/checkout" onClick={closeCart} className="btn btn-primary btn-lg w-full">
              Continue to checkout
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/cart"
              onClick={closeCart}
              className="flex min-h-11 items-center justify-center text-center text-[0.72rem] font-bold uppercase tracking-[0.14em] text-forest underline decoration-gold underline-offset-4 transition-colors duration-300 hover:text-gold-deep"
            >
              View full basket
            </Link>
          </div>
        )
      }
    >
      {isEmpty ? (
        <div className="flex min-h-[50dvh] flex-col items-center justify-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-gold/45 bg-gradient-to-b from-gold-light/80 to-gold/35 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_16px_28px_-18px_rgba(168,134,75,0.7)]">
            <ShoppingBag size={26} aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">Your basket is empty</h3>
          <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-charcoal/65">
            Start with a hand-stretched pizza, a char-grilled kebab or something from our Indian kitchen.
          </p>
          <Link to="/menu" onClick={closeCart} className="btn btn-primary btn-lg mt-6 w-full max-w-xs">
            Browse the menu
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          <ul>
            {lines.map((line) => (
              <CartLineItem key={line.key} line={line} />
            ))}
          </ul>
          <FreebiesPanel compact />
        </div>
      )}
    </Drawer>
  );
}

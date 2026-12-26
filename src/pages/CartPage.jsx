import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, MapPin, ShoppingBag, Store, Trash2, Truck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { CartLineItem } from '../components/cart/CartLineItem';
import { FreebiesPanel } from '../components/cart/FreebiesPanel';
import { useUIStore } from '../stores/uiStore';
import {
  clearCart,
  selectCartCount,
  selectCartLines,
  selectDiscount,
  selectGoodsSubtotal,
  selectPaidSubtotal,
} from '../features/cart/cartSlice';
import { deliveryAreaMap, getDeliveryCharge, MIN_ORDER_DELIVERY } from '../features/menu/data/delivery';
import { formatPrice } from '../features/menu/menuSelectors';
import { selectSavedDelivery } from '../features/user/userSlice';

export default function CartPage() {
  usePageMeta({
    title: 'Your Cart',
    description: 'Review your order from The Godfather Food, Driffield before checking out for delivery or collection.',
    path: '/cart',
  });

  const dispatch = useDispatch();
  const lines = useSelector(selectCartLines);
  const cartCount = useSelector(selectCartCount);
  const paidSubtotal = useSelector(selectPaidSubtotal);
  const goodsSubtotal = useSelector(selectGoodsSubtotal);
  const discount = useSelector(selectDiscount);
  const orderType = useSelector((s) => s.checkout.orderType);
  const checkoutAreaId = useSelector((s) => s.checkout.areaId);
  const checkoutAreaChosen = useSelector((s) => s.checkout.areaChosen);
  const savedDelivery = useSelector(selectSavedDelivery);
  const openAreaPicker = useUIStore((s) => s.openAreaPicker);

  const isEmpty = lines.length === 0;

  // Only use a delivery area the visitor has actually chosen (in the app shell,
  // at checkout, or saved on this device at a previous checkout). Never guessed.
  const hasSavedArea = Boolean(savedDelivery?.areaId && deliveryAreaMap[savedDelivery.areaId]);
  const effectiveAreaChosen = checkoutAreaChosen || hasSavedArea;
  const effectiveAreaId = checkoutAreaChosen ? checkoutAreaId : hasSavedArea ? savedDelivery.areaId : checkoutAreaId;
  const area = deliveryAreaMap[effectiveAreaId] || null;

  const isDelivery = orderType === 'delivery';
  const deliveryKnown = !isDelivery || (effectiveAreaChosen && Boolean(area));
  const deliveryCharge = isDelivery && deliveryKnown ? getDeliveryCharge('delivery', effectiveAreaId) : 0;
  const total = Math.round((paidSubtotal + deliveryCharge) * 100) / 100;
  const deliveryGap = Math.max(0, MIN_ORDER_DELIVERY - paidSubtotal);
  const ctaValue = deliveryKnown ? total : paidSubtotal;

  return (
    <div className="bg-cream">
      <section className="cart-header surface-forest relative overflow-hidden rounded-b-[1.9rem] lg:rounded-none">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-20 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="container-lux relative pb-6 pt-5 sm:pb-12 sm:pt-12 lg:pb-16 lg:pt-16">
          <span className="eyebrow eyebrow-light">Your order</span>
          <h1 className="mt-2.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-balance text-[2.3rem] leading-[0.95] text-cream-light sm:mt-4 sm:text-6xl">
            Your Cart
            <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-gold-light">
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </h1>
          <p className="mt-2.5 max-w-xl text-[0.82rem] leading-relaxed text-cream/70 sm:mt-4 sm:text-sm">
            Check everything looks right, add any on-request complimentary voucher, then continue to checkout.
          </p>
        </div>
      </section>

      <div
        className={`container-lux pt-5 sm:pt-10 lg:pt-14 ${
          isEmpty ? 'pb-12 lg:pb-14' : 'pb-[calc(var(--bottom-nav-offset)+10rem)] lg:pb-14'
        }`}
      >
        {isEmpty ? (
          <div className="cart-empty-slip glass-light relative mx-auto flex max-w-lg flex-col items-center overflow-hidden px-5 py-12 text-center sm:px-6 sm:py-14">
            <div className="ambient-gold pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-gold/45 bg-gradient-to-b from-gold-light/80 to-gold/35 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_16px_28px_-18px_rgba(168,134,75,0.7)]">
              <ShoppingBag size={26} aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-[2.1rem] font-semibold leading-none text-forest sm:text-4xl">Your cart is empty</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
              Start with a hand-stretched pizza, a char-grilled kebab or something from our Indian kitchen.
            </p>
            <div className="mt-7 flex w-full flex-col justify-center gap-3 min-[400px]:flex-row">
              <Link to="/menu" className="btn btn-primary">
                Explore the menu
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/offers" className="btn btn-outline">
                View meal deals
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
            <div className="min-w-0">
              <div className="cart-docket relative overflow-hidden p-4 sm:p-6">
                <div className="cart-docket-strip" aria-hidden="true">
                  <span>Order docket</span>
                  <span>Kitchen copy</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-forest/10 pb-3 min-[360px]:gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display text-[1.6rem] font-semibold leading-none text-forest min-[360px]:text-[1.9rem] sm:text-3xl">
                      Your items
                    </h2>
                    <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-charcoal/45 min-[360px]:text-[0.68rem] min-[360px]:tracking-[0.1em]">
                      {lines.length} {lines.length === 1 ? 'line' : 'lines'} in your cart
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch(clearCart())}
                    className="-mr-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-charcoal/50 transition hover:bg-red-50 hover:text-red-700 active:scale-95 min-[360px]:px-2.5 min-[360px]:text-[0.68rem] min-[360px]:tracking-[0.1em] sm:min-h-0 sm:py-1.5"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    Empty cart
                  </button>
                </div>
                <ul>
                  {lines.map((line) => (
                    <CartLineItem key={line.key} line={line} />
                  ))}
                </ul>
                <Link
                  to="/menu"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-4 text-[0.7rem] font-extrabold uppercase tracking-[0.1em] text-forest transition duration-300 hover:border-gold hover:bg-white hover:text-gold-deep active:scale-[0.98]"
                >
                  + Add more items
                </Link>
              </div>

              <div className="mt-5 sm:mt-6">
                <FreebiesPanel />
              </div>
            </div>

            <aside className="lg:sticky lg:top-[calc(var(--header-height)+1.25rem)]">
              <div className="cart-receipt glass-light rounded-[1.6rem] p-4 sm:p-6">
                <div className="cart-receipt-tag" aria-hidden="true">
                  <span>Guest check</span>
                  <span>{lines.length} {lines.length === 1 ? 'line' : 'lines'}</span>
                </div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">Order summary</h2>
                <div className="rule-gold mt-3.5" aria-hidden="true" />
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-charcoal/65">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{formatPrice(goodsSubtotal)}</dd>
                  </div>
                  <div className={`flex items-center justify-between ${discount > 0 ? 'font-semibold text-gold-deep' : 'text-charcoal/50'}`}>
                    <dt>Discount{discount > 0 ? ' · complimentary voucher' : ''}</dt>
                    <dd className="tabular-nums">{discount > 0 ? `−${formatPrice(discount)}` : '−£0.00'}</dd>
                  </div>

                  {/* Delivery charge */}
                  {isDelivery ? (
                    <div className="flex items-start justify-between gap-3 text-charcoal/65">
                      <dt className="flex min-w-0 items-center gap-1.5">
                        <Truck size={14} className="shrink-0 text-gold-deep" aria-hidden="true" />
                        <span className="min-w-0">
                          Delivery
                          {deliveryKnown && area ? (
                            <span className="block text-[0.68rem] font-semibold text-charcoal/45">{area.name}</span>
                          ) : null}
                        </span>
                      </dt>
                      <dd className="flex shrink-0 items-center gap-2 text-right">
                        {deliveryKnown ? (
                          <span className="tabular-nums">{formatPrice(deliveryCharge)}</span>
                        ) : (
                          <span className="text-[0.7rem] font-semibold text-gold-deep">Area not selected</span>
                        )}
                        <button
                          type="button"
                          onClick={openAreaPicker}
                          className="inline-flex min-h-11 items-center rounded-full border border-forest/15 bg-white/70 px-3 text-[0.64rem] font-extrabold uppercase tracking-[0.08em] text-forest transition active:scale-95"
                          aria-label={deliveryKnown ? 'Change delivery area' : 'Select your delivery area'}
                        >
                          <MapPin size={12} className="mr-1 text-gold-deep" aria-hidden="true" />
                          {deliveryKnown ? 'Change' : 'Select area'}
                        </button>
                      </dd>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-charcoal/65">
                      <dt className="flex items-center gap-1.5">
                        <Store size={14} className="text-gold-deep" aria-hidden="true" />
                        Collection
                      </dt>
                      <dd className="font-semibold text-forest">Free · 25 Mill St</dd>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-forest/10 pt-3.5 text-forest">
                    <dt className="text-sm font-extrabold uppercase tracking-[0.08em]">{deliveryKnown ? 'Total' : 'Total before delivery'}</dt>
                    <dd className="font-display text-[1.9rem] font-semibold leading-none tabular-nums">{formatPrice(ctaValue)}</dd>
                  </div>
                </dl>

                {isDelivery && !deliveryKnown && (
                  <p className="mt-3 rounded-xl border border-gold/35 bg-gold/10 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal/70">
                    Choose your delivery area to see the exact charge — or pick it on the first checkout step.
                  </p>
                )}

                {isDelivery && deliveryGap > 0 && (
                  <p className="mt-3 flex items-start gap-2 rounded-xl border border-gold/35 bg-gold/10 px-3.5 py-3 text-xs leading-relaxed text-charcoal/75">
                    <Truck size={15} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                    <span>
                      Add <strong className="text-forest">{formatPrice(deliveryGap)}</strong> more to reach the{' '}
                      {formatPrice(MIN_ORDER_DELIVERY)} delivery minimum. Collection has no minimum order.
                    </span>
                  </p>
                )}

                <Link to="/checkout" className="btn btn-primary btn-lg mt-5 hidden w-full lg:inline-flex">
                  Proceed to Checkout
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-charcoal/50">
                  Your cart is saved on this device. No payment is taken until your order is confirmed.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Sticky checkout bar on phones and tablets, sitting above the bottom navigation */}
      {!isEmpty && (
        <div className="safe-bottom-gap fixed inset-x-0 bottom-[var(--bottom-nav-offset)] z-[55] border-t border-forest/10 bg-cream-light/95 px-5 pt-3 shadow-[0_-12px_30px_-22px_rgba(7,81,61,0.45)] backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-3xl flex-col gap-2 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between min-[420px]:gap-4">
            <div className="flex min-w-0 items-baseline justify-between gap-2 min-[420px]:block">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-charcoal/50">
                {deliveryKnown ? 'Total' : 'Subtotal'} · {cartCount} {cartCount === 1 ? 'item' : 'items'}
              </p>
              <p className="font-display text-[1.65rem] font-semibold leading-none text-forest min-[420px]:text-[1.8rem]">
                {formatPrice(ctaValue)}
              </p>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-lg w-full shrink-0 !px-4 min-[420px]:w-auto min-[420px]:!px-5">
              Proceed to Checkout
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

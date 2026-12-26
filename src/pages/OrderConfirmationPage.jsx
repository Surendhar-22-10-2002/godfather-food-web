import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle2, Clock, MapPin, Phone, ShoppingBag, XCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { clearCart } from '../features/cart/cartSlice';
import { resetCheckout } from '../features/checkout/checkoutSlice';
import { site } from '../features/menu/data/site';
import { formatPrice } from '../features/menu/menuSelectors';

export default function OrderConfirmationPage() {
  usePageMeta({
    title: 'Order Confirmation',
    description: 'Confirmation details for your order from The Godfather Food, Driffield.',
    path: '/order-confirmation',
  });

  const dispatch = useDispatch();
  const { status, order, submitted } = useSelector((state) => state.order);
  const clearedRef = useRef(false);

  const isConfirmed = status === 'confirmed' && Boolean(order);

  useEffect(() => {
    if (isConfirmed && !clearedRef.current) {
      clearedRef.current = true;
      dispatch(clearCart());
      dispatch(resetCheckout());
    }
  }, [isConfirmed, dispatch]);

  if (!isConfirmed) {
    return (
      <div className="relative overflow-hidden bg-cream">
        <div className="ambient-gold pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full opacity-40 blur-2xl" aria-hidden="true" />
        <div className="container-lux relative py-14 sm:py-24">
        <div className="confirm-void glass-light relative mx-auto flex max-w-2xl flex-col items-center overflow-hidden px-5 py-12 text-center sm:px-8">
          <span className="confirm-void-stamp" aria-hidden="true">
            Not confirmed
          </span>
          <span className="relative flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-forest/15 bg-white/70 text-charcoal/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_14px_26px_-20px_rgba(37,37,31,0.5)]">
            <XCircle size={28} aria-hidden="true" />
          </span>
          <span className="eyebrow mt-6 justify-center">No confirmed order</span>
          <h1 className="mt-4 text-balance text-4xl text-forest sm:text-5xl">There is no confirmed order to show.</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-charcoal/65">
            This page only displays an order after the restaurant&apos;s ordering service has confirmed it. If you have just
            placed an order and expected to see a confirmation, please call us on{' '}
            <a href={site.phoneHref} className="font-bold text-forest underline underline-offset-2">
              {site.phoneDisplay}
            </a>{' '}
            so we can check. No payment has been taken through this page.
          </p>
          <div className="mt-7 flex w-full flex-col justify-center gap-3 min-[400px]:flex-row">
            <Link to="/menu" className="btn btn-primary">
              Browse the menu
            </Link>
            <a href={site.phoneHref} className="btn btn-outline">
              <Phone size={15} aria-hidden="true" />
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
        </div>
      </div>
    );
  }

  const lines = submitted?.lines || [];
  const pricing = submitted?.pricing || {};
  const customer = submitted?.customer || {};
  const orderType = submitted?.orderType || order.orderType || 'delivery';
  const deliveryArea = submitted?.deliveryArea || null;
  const reference = order.orderId || order.id || '—';

  return (
    <div className="bg-cream">
      <section className="confirm-hero surface-forest relative overflow-hidden">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="confirm-seal hidden lg:block" aria-hidden="true">
          <span className="confirm-seal-ring">
            <em>GF</em>
            <i>Confirmed</i>
          </span>
        </div>
        <div className="container-lux relative z-[3] py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-light/70 bg-gradient-to-b from-gold-light to-gold px-4 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_24px_-16px_rgba(0,0,0,0.6)]">
            <CheckCircle2 size={14} aria-hidden="true" />
            Order confirmed
          </span>
          <h1 className="mt-5 text-balance text-[2.6rem] leading-[0.95] text-cream-light sm:text-6xl">
            Thank you{customer.fullName ? `, ${customer.fullName.split(' ')[0]}` : ''}.
            <em className="block font-display italic text-gold-light">Your order is confirmed.</em>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/70">
            Your order reference is <strong className="font-bold text-gold-light">{reference}</strong>. Our kitchen has accepted
            your order and will prepare it fresh.
          </p>
        </div>
      </section>

      <div className="relative overflow-hidden py-10 sm:py-14">
        <div className="ambient-gold pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full opacity-40 blur-2xl" aria-hidden="true" />
      <div className="container-lux relative grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <section className="confirm-ticket glass-light rounded-[1.6rem] p-5 sm:p-6" aria-labelledby="confirmed-items">
            <div className="confirm-ticket-strip" aria-hidden="true">
              <span>Order ticket</span>
              <span>Confirmed · {lines.length} {lines.length === 1 ? 'line' : 'lines'}</span>
            </div>
            <h2 id="confirmed-items" className="text-3xl text-forest">Your order</h2>
            <div className="rule-gold mt-3.5" aria-hidden="true" />
            <ul className="mt-4 divide-y divide-forest/10 border-y border-forest/10">
              {lines.map((line, index) => (
                <li key={`${line.name}-${index}`} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-bold text-forest">
                      {line.quantity} × {line.name}
                      {line.variantLabel ? <span className="font-semibold text-charcoal/55"> · {line.variantLabel}</span> : null}
                    </p>
                    {line.selections?.length > 0 && (
                      <p className="mt-0.5 text-[0.72rem] leading-snug text-charcoal/60">
                        {line.selections.map((s) => s.text).join(' · ')}
                      </p>
                    )}
                  </div>
                  <p className="shrink-0 font-display text-[1.25rem] font-semibold leading-none tabular-nums text-forest">
                    {line.type === 'reward' ? '£0.00' : formatPrice(line.unitPrice * line.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 text-sm">
              {pricing.voucherDiscount > 0 && (
                <div className="flex justify-between text-gold-deep">
                  <dt>Complimentary voucher</dt>
                  <dd className="tabular-nums">−{formatPrice(pricing.voucherDiscount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-charcoal/70">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatPrice(pricing.subtotal ?? 0)}</dd>
              </div>
              <div className="flex justify-between text-charcoal/70">
                <dt>{orderType === 'delivery' ? `Delivery${deliveryArea ? ` · ${deliveryArea.name}` : ''}` : 'Collection'}</dt>
                <dd className="tabular-nums">{orderType === 'delivery' ? formatPrice(pricing.deliveryCharge ?? 0) : 'Free'}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-forest/10 pt-3.5 text-forest">
                <dt className="text-sm font-extrabold uppercase tracking-[0.08em]">Total</dt>
                <dd className="font-display text-[1.9rem] font-semibold leading-none tabular-nums">{formatPrice(pricing.total ?? 0)}</dd>
              </div>
            </dl>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="confirm-label info-card relative overflow-hidden p-5 sm:p-6">
            <div className="ambient-gold pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
            <h2 className="relative text-2xl text-forest">{orderType === 'delivery' ? 'Delivery details' : 'Collection details'}</h2>
            <div className="rule-gold relative mt-3" aria-hidden="true" />
            <ul className="relative mt-4 space-y-3.5 text-sm text-charcoal/75">
              {orderType === 'delivery' ? (
                <li className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block font-bold text-forest">{customer.fullName}</strong>
                    {customer.address?.line1}
                    {customer.address?.line2 ? `, ${customer.address.line2}` : ''}
                    <br />
                    {customer.address?.town}, {customer.address?.postcode}
                  </span>
                </li>
              ) : (
                <li className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block font-bold text-forest">{site.name}</strong>
                    {site.address}
                  </span>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                  <Phone size={15} aria-hidden="true" />
                </span>
                <span className="pt-1.5">{customer.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                  <Clock size={15} aria-hidden="true" />
                </span>
                <span className="pt-0.5">Our kitchen will confirm your preparation time. Delivery times vary with demand.</span>
              </li>
            </ul>
            <p className="relative mt-4 rounded-[0.9rem] border border-forest/10 bg-cream/70 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal/60">
              Payment method: {submitted?.paymentMethod === 'cash' ? 'Cash on delivery / collection' : 'Card'}.
            </p>
            <div className="confirm-barcode" aria-hidden="true" />
          </section>

          <div className="flex flex-col gap-3">
            <Link to="/menu" className="btn btn-primary w-full">
              <ShoppingBag size={16} aria-hidden="true" />
              Order something else
            </Link>
            <a href={site.phoneHref} className="btn btn-outline w-full">
              <Phone size={15} aria-hidden="true" />
              Call the restaurant
            </a>
          </div>
        </aside>
      </div>
      </div>
    </div>
  );
}

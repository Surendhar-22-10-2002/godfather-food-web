import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { loadRoute } from '../app/routeLoaders';
import { smoothNavigate } from '../app/smoothTransition';
import { SmartImage } from '../components/ui/SmartImage';
import { SelectMenu } from '../components/ui/SelectMenu';
import {
  selectCartLines,
  selectDiscount,
  selectGoodsSubtotal,
  selectPaidSubtotal,
  selectRewardLine,
} from '../features/cart/cartSlice';
import {
  setAreaId,
  setCustomer,
  setOrderType,
  setPaymentMethod,
} from '../features/checkout/checkoutSlice';
import { resetOrder, submitOrderThunk } from '../features/orders/orderSlice';
import {
  saveCheckoutDetails,
  selectSavedDelivery,
  selectUserProfile,
} from '../features/user/userSlice';
import { deliveryAreaMap, deliveryAreas, getDeliveryCharge, MIN_ORDER_DELIVERY } from '../features/menu/data/delivery';
import { site } from '../features/menu/data/site';
import { formatPrice } from '../features/menu/menuSelectors';
import { paymentMethods, isOrderingConfigured } from '../features/payment/paymentService';

/**
 * Review-step address/contact block. It subscribes to the form values on its
 * own, so typing in the details or address steps (when this block is not even
 * mounted) never re-renders the whole checkout page on every keystroke.
 */
function CheckoutReviewDetails({ control, orderType, areaName }) {
  const values = useWatch({ control }) || {};
  return (
    <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
      <div className="rounded-[1.1rem] border border-forest/10 bg-cream/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
        <dt className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-gold-deep">
          {orderType === 'delivery' ? 'Delivering to' : 'Collection from'}
        </dt>
        <dd className="mt-1.5 text-charcoal/80">
          {orderType === 'delivery' ? (
            <>
              <span className="block font-bold text-forest">{values.fullName}</span>
              {values.addressLine1}
              {values.addressLine2 ? `, ${values.addressLine2}` : ''}
              <br />
              {values.town}, {String(values.postcode || '').toUpperCase()}
              <span className="mt-1 block text-xs text-charcoal/55">{areaName}</span>
            </>
          ) : (
            <>
              <span className="block font-bold text-forest">{site.name}</span>
              {site.address}
            </>
          )}
        </dd>
      </div>
      <div className="rounded-[1.1rem] border border-forest/10 bg-cream/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
        <dt className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-gold-deep">Contact</dt>
        <dd className="mt-1.5 text-charcoal/80">
          <span className="block font-bold text-forest">{values.fullName}</span>
          {values.phone}
          {values.email ? <span className="block">{values.email}</span> : null}
        </dd>
      </div>
      {values.notes?.trim() && (
        <div className="rounded-[1.1rem] border border-forest/10 bg-cream/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:col-span-2">
          <dt className="text-[0.64rem] font-bold uppercase tracking-[0.16em] text-gold-deep">Order notes</dt>
          <dd className="mt-1.5 whitespace-pre-line text-charcoal/80">{values.notes}</dd>
        </div>
      )}
    </dl>
  );
}

const steps = [
  { id: 'type', label: 'Order type' },
  { id: 'details', label: 'Your details' },
  { id: 'address', label: 'Delivery' },
  { id: 'summary', label: 'Summary' },
  { id: 'payment', label: 'Payment' },
];

const phoneRegex = /^[0-9+()\-\s]{9,18}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const postcodeRegex = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/;

const schema = z
  .object({
    orderType: z.enum(['delivery', 'collection']),
    areaId: z.string(),
    fullName: z.string().trim().min(2, 'Please enter your full name.').max(80, 'Name is too long.'),
    phone: z
      .string()
      .trim()
      .min(1, 'Please enter a contact phone number.')
      .regex(phoneRegex, 'Please enter a valid phone number.'),
    email: z
      .string()
      .trim()
      .max(120, 'Email is too long.')
      .refine((value) => value === '' || emailRegex.test(value), 'Please enter a valid email address.'),
    addressLine1: z.string().trim().max(120, 'Address is too long.'),
    addressLine2: z.string().trim().max(120, 'Address is too long.'),
    town: z.string().trim().max(80, 'Town is too long.'),
    postcode: z.string().trim().max(12, 'Postcode is too long.'),
    notes: z.string().trim().max(400, 'Please keep notes under 400 characters.'),
    paymentMethod: z.enum(['card', 'cash']),
  })
  .superRefine((data, ctx) => {
    if (data.orderType !== 'delivery') return;
    if (data.addressLine1.length < 4) {
      ctx.addIssue({ code: 'custom', path: ['addressLine1'], message: 'Please enter your house number and street.' });
    }
    if (data.town.length < 2) {
      ctx.addIssue({ code: 'custom', path: ['town'], message: 'Please enter your town or village.' });
    }
    if (!postcodeRegex.test(data.postcode)) {
      ctx.addIssue({ code: 'custom', path: ['postcode'], message: 'Please enter a valid UK postcode.' });
    }
  });

const stepFields = {
  type: ['orderType', 'areaId'],
  details: ['fullName', 'phone', 'email'],
  address: ['addressLine1', 'addressLine2', 'town', 'postcode', 'notes'],
  summary: [],
  payment: ['paymentMethod'],
};

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="field-error" role="alert">
      {message}
    </p>
  );
}

export default function CheckoutPage() {
  usePageMeta({
    title: 'Checkout',
    description: 'Complete your order from The Godfather Food, Driffield for delivery or collection.',
    path: '/checkout',
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const lines = useSelector(selectCartLines);
  const paidSubtotal = useSelector(selectPaidSubtotal);
  const goodsSubtotal = useSelector(selectGoodsSubtotal);
  const discount = useSelector(selectDiscount);
  const rewardLine = useSelector(selectRewardLine);

  const checkout = useSelector((state) => state.checkout);
  const order = useSelector((state) => state.order);
  const savedProfile = useSelector(selectUserProfile);
  const savedDelivery = useSelector(selectSavedDelivery);

  const [stepIndex, setStepIndex] = useState(0);
  // Device-local pre-fill: only use a saved area if one was explicitly saved previously.
  const savedAreaId =
    savedDelivery?.areaId && deliveryAreaMap[savedDelivery.areaId] ? savedDelivery.areaId : '';
  const initialAreaId = checkout.areaChosen ? checkout.areaId : savedAreaId || checkout.areaId;
  const [rememberDetails, setRememberDetails] = useState(true);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: {
      orderType: checkout.orderType,
      areaId: initialAreaId,
      fullName: checkout.customer?.fullName || savedProfile?.fullName || '',
      phone: checkout.customer?.phone || savedProfile?.phone || '',
      email: checkout.customer?.email || savedProfile?.email || '',
      addressLine1: checkout.customer?.addressLine1 || savedDelivery?.addressLine1 || '',
      addressLine2: checkout.customer?.addressLine2 || savedDelivery?.addressLine2 || '',
      town: checkout.customer?.town || savedDelivery?.town || '',
      postcode: checkout.customer?.postcode || savedDelivery?.postcode || '',
      notes: checkout.customer?.notes || '',
      paymentMethod: checkout.paymentMethod,
    },
  });

  const orderType = useWatch({ control, name: 'orderType' });
  const areaId = useWatch({ control, name: 'areaId' });
  const paymentMethod = useWatch({ control, name: 'paymentMethod' });

  const deliveryCharge = orderType === 'delivery' ? getDeliveryCharge('delivery', areaId) : 0;
  const total = useMemo(
    () => Math.round((paidSubtotal + (deliveryCharge || 0)) * 100) / 100,
    [paidSubtotal, deliveryCharge],
  );
  const belowDeliveryMinimum = orderType === 'delivery' && paidSubtotal < MIN_ORDER_DELIVERY;
  const area = deliveryAreaMap[areaId] || deliveryAreas[0];
  const isBusy = order.status === 'submitting' || order.status === 'redirecting';

  useEffect(() => {
    // A fresh visit to checkout should never inherit a previously confirmed order.
    dispatch(resetOrder());
    // Warm the confirmation chunk while the visitor fills in checkout so the
    // post-order View Transition never has to wait on a page chunk.
    loadRoute('confirmation').catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    if (order.status === 'confirmed') {
      smoothNavigate(() => navigate('/order-confirmation', { replace: true }));
    }
  }, [order.status, navigate]);

  useEffect(() => {
    if (order.status === 'redirecting' && order.redirectUrl) {
      window.location.assign(order.redirectUrl);
    }
  }, [order.status, order.redirectUrl]);

  if (lines.length === 0 && order.status !== 'confirmed') {
    return (
      <div className="relative overflow-hidden bg-cream">
        <div className="ambient-gold pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
        <div className="container-lux relative py-16 sm:py-24">
          <div className="checkout-void glass-light relative mx-auto flex max-w-lg flex-col items-center overflow-hidden px-5 py-12 text-center sm:px-6 sm:py-14">
            <span className="relative flex h-16 w-16 items-center justify-center rounded-[1.25rem] border border-gold/45 bg-gradient-to-b from-gold-light/80 to-gold/35 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_16px_28px_-18px_rgba(168,134,75,0.7)]">
              <ShoppingBag size={26} aria-hidden="true" />
            </span>
            <h1 className="relative mt-5 text-4xl text-forest sm:text-5xl">Nothing to check out yet</h1>
            <div className="rule-gold relative mt-4 w-20" aria-hidden="true" />
            <p className="relative mt-4 max-w-md text-sm leading-relaxed text-charcoal/65">
              Your basket is empty. Add a few dishes from the menu and come back when you are ready.
            </p>
            <Link to="/menu" className="btn btn-primary relative mt-7">
              Browse the menu
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const persistCheckoutState = () => {
    const values = getValues();
    dispatch(setOrderType(values.orderType));
    dispatch(setAreaId(values.areaId));
    dispatch(setPaymentMethod(values.paymentMethod));
    dispatch(
      setCustomer({
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        addressLine1: values.addressLine1,
        addressLine2: values.addressLine2,
        town: values.town,
        postcode: values.postcode,
        notes: values.notes,
      }),
    );
    // Remember the details in this browser when the visitor leaves the box ticked.
    if (rememberDetails) {
      dispatch(
        saveCheckoutDetails({
          profile: { fullName: values.fullName, phone: values.phone, email: values.email },
          delivery:
            values.orderType === 'delivery'
              ? {
                  areaId: values.areaId,
                  addressLine1: values.addressLine1,
                  addressLine2: values.addressLine2,
                  town: values.town,
                  postcode: values.postcode,
                }
              : null,
        }),
      );
    }
  };

  const goNext = async () => {
    const step = steps[stepIndex];
    let valid = true;
    if (step.id === 'type') {
      if (belowDeliveryMinimum) return;
      valid = await trigger(['orderType', 'areaId']);
    } else if (step.id === 'address' && orderType === 'collection') {
      valid = await trigger(['notes']);
    } else if (stepFields[step.id].length > 0) {
      valid = await trigger(stepFields[step.id]);
    }
    if (!valid) return;
    persistCheckoutState();
    setStepIndex((index) => Math.min(steps.length - 1, index + 1));
  };

  const goBack = () => {
    persistCheckoutState();
    setStepIndex((index) => Math.max(0, index - 1));
  };

  const onPlaceOrder = async (values) => {
    persistCheckoutState();
    const payload = {
      orderType: values.orderType,
      deliveryArea: values.orderType === 'delivery' ? { id: area.id, name: area.name, charge: area.charge } : null,
      customer: {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim() || null,
        address:
          values.orderType === 'delivery'
            ? {
                line1: values.addressLine1.trim(),
                line2: values.addressLine2.trim() || null,
                town: values.town.trim(),
                postcode: values.postcode.trim().toUpperCase(),
              }
            : null,
        notes: values.notes.trim() || null,
      },
      paymentMethod: values.paymentMethod,
      lines: lines.map((line) => ({
        type: line.type,
        itemId: line.itemId ?? null,
        dealId: line.dealId ?? null,
        rewardId: line.rewardId ?? null,
        name: line.name,
        variantLabel: line.variantLabel ?? null,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        regularPrice: line.regularPrice ?? null,
        selections: line.selections || [],
      })),
      pricing: {
        goodsSubtotal,
        voucherDiscount: discount,
        subtotal: paidSubtotal,
        deliveryCharge: deliveryCharge || 0,
        total,
      },
      voucher: rewardLine
        ? { rewardId: rewardLine.rewardId, itemId: rewardLine.itemId, name: rewardLine.name, itemName: rewardLine.itemName }
        : null,
      placedAt: new Date().toISOString(),
    };
    try {
      const result = await dispatch(submitOrderThunk(payload)).unwrap();
      if (result?.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
      }
    } catch {
      // The error message is held in Redux and shown in the payment step.
    }
  };

  const currentStep = steps[stepIndex];
  const isLast = stepIndex === steps.length - 1;

  // Enter on an earlier step advances the step instead of placing the order.
  const handleFormSubmit = (event) => {
    if (!isLast) {
      event.preventDefault();
      goNext();
      return;
    }
    handleSubmit(onPlaceOrder)(event);
  };

  return (
    <div className="bg-cream">
      <section className="surface-forest relative overflow-hidden">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-20 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full border border-gold/15" aria-hidden="true" />
        <span className="checkout-hero-mark hidden lg:block" aria-hidden="true">
          01 — 05
        </span>
        <div className="container-lux relative z-[2] pb-5 pt-4 sm:py-14">
          <span className="eyebrow eyebrow-light">Secure checkout</span>
          <h1 className="mt-2.5 text-balance text-[2rem] leading-[0.95] text-cream-light sm:mt-4 sm:text-5xl">Almost at the table.</h1>
          <p className="mt-2.5 max-w-xl text-[0.82rem] leading-relaxed text-cream/65 sm:mt-4 sm:text-sm">
            A few quick steps — delivery or collection, your details, then payment. Your order is only confirmed once our team or
            payment provider accepts it.
          </p>
        </div>
      </section>

      <div className="relative overflow-hidden pb-28 pt-5 sm:pb-12 sm:pt-12">
        <div className="ambient-gold pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -right-24 bottom-40 h-96 w-96 rounded-full opacity-40 blur-2xl" aria-hidden="true" />
        <div className="container-lux relative">
        {/* Mobile compact step indicator */}
        <div className="mb-5 sm:hidden">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-gold-deep">
              Step {stepIndex + 1} of {steps.length} · {currentStep.label}
            </p>
            {stepIndex > 0 ? (
              <button
                type="button"
                onClick={goBack}
                disabled={isBusy}
                className="-mr-1 inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-bold uppercase tracking-[0.12em] text-forest transition active:scale-95 disabled:opacity-40"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Back
              </button>
            ) : (
              <Link
                to="/cart"
                className="-mr-1 inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-bold uppercase tracking-[0.12em] text-forest"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Basket
              </Link>
            )}
          </div>
          <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
            {steps.map((step, index) => (
              <span
                key={step.id}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  index < stepIndex ? 'bg-gold' : index === stepIndex ? 'bg-forest' : 'bg-forest/10'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet / desktop pill stepper */}
        <ol className="checkout-steps no-scrollbar mb-8 hidden gap-2 overflow-x-auto pb-1 sm:flex" aria-label="Checkout progress">
          {steps.map((step, index) => {
            const state = index < stepIndex ? 'done' : index === stepIndex ? 'current' : 'upcoming';
            return (
              <li key={step.id} className="flex min-w-0 flex-1 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (index < stepIndex && !isBusy) {
                      persistCheckoutState();
                      setStepIndex(index);
                    }
                  }}
                  disabled={index >= stepIndex || isBusy}
                  aria-current={state === 'current' ? 'step' : undefined}
                  className={`flex w-full items-center gap-2 rounded-full border px-3 py-2 text-left text-[0.7rem] font-bold transition duration-300 ${
                    state === 'current'
                      ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_22px_-16px_rgba(7,81,61,0.85)]'
                      : state === 'done'
                        ? 'border-gold/50 bg-cream-light text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold hover:bg-white/80'
                        : 'border-forest/10 bg-cream-light/50 text-charcoal/45'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-extrabold ${
                      state === 'current'
                        ? 'bg-gold text-charcoal'
                        : state === 'done'
                          ? 'bg-forest text-cream-light'
                          : 'bg-forest/10 text-charcoal/50'
                    }`}
                  >
                    {state === 'done' ? <Check size={11} aria-hidden="true" /> : index + 1}
                  </span>
                  <span className="truncate">{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <form
          id="checkout-form"
          onSubmit={handleFormSubmit}
          noValidate
          className="grid items-start gap-7 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_360px]"
        >
          <div className="checkout-sheet glass-light min-w-0 rounded-[1.6rem] p-4 sm:p-7">
            {/* Step 1: order type */}
            {currentStep.id === 'type' && (
              <div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">How would you like your order?</h2>
                <p className="mt-2 text-sm text-charcoal/65">Choose delivery to your door or collection from 25 Mill Street.</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Order type">
                  {[
                    { id: 'delivery', title: 'Delivery', text: 'Hot and fresh to your door.', icon: Truck },
                    { id: 'collection', title: 'Collection', text: 'Pick up from 25 Mill St, Driffield.', icon: Store },
                  ].map((option) => {
                    const Icon = option.icon;
                    const active = orderType === option.id;
                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-[1.2rem] border p-4 transition duration-300 ease-[var(--ease-lux)] focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 ${
                          active
                            ? 'border-forest bg-gradient-to-b from-forest-soft to-forest-deep text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_34px_-22px_rgba(7,81,61,0.9)]'
                            : 'border-forest/12 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold/70 hover:bg-white'
                        }`}
                      >
                        <input type="radio" value={option.id} className="sr-only" {...register('orderType')} />
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] ${
                            active
                              ? 'border border-gold-light/60 bg-gradient-to-b from-gold-light to-gold text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
                              : 'border border-gold/30 bg-gold/12 text-gold-deep'
                          }`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span>
                          <span className={`block font-display text-2xl font-semibold leading-none ${active ? 'text-cream-light' : 'text-forest'}`}>
                            {option.title}
                          </span>
                          <span className={`mt-1 block text-xs leading-relaxed ${active ? 'text-cream/75' : 'text-charcoal/60'}`}>{option.text}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>

                {orderType === 'delivery' && (
                  <div className="mt-6">
                    <label htmlFor="areaId" className="field-label">
                      Delivery area
                    </label>
                    <Controller
                      control={control}
                      name="areaId"
                      render={({ field }) => (
                        <SelectMenu
                          id="areaId"
                          value={field.value ?? ''}
                          onChange={(nextAreaId) => {
                            field.onChange(nextAreaId);
                            if (deliveryAreaMap[nextAreaId]) dispatch(setAreaId(nextAreaId));
                          }}
                          onBlur={field.onBlur}
                          options={deliveryAreas.map((item) => ({
                            value: item.id,
                            label: `${item.name} — ${formatPrice(item.charge)}`,
                          }))}
                          label="Delivery area"
                          menuMinWidth={280}
                        />
                      )}
                    />
                    <p className="field-hint">
                      Delivery minimum {formatPrice(MIN_ORDER_DELIVERY)}. Your charge for {area.name} is{' '}
                      {formatPrice(area.charge)}.
                    </p>
                    {belowDeliveryMinimum && (
                      <p className="mt-4 flex items-start gap-2 rounded-[1.05rem] border border-gold/45 bg-gradient-to-br from-gold/20 to-gold/8 px-3.5 py-3 text-xs leading-relaxed text-charcoal/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]" role="alert">
                        <AlertTriangle size={15} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                        <span>
                          Your basket is {formatPrice(paidSubtotal)} — delivery orders need a minimum of{' '}
                          {formatPrice(MIN_ORDER_DELIVERY)}. Add {formatPrice(MIN_ORDER_DELIVERY - paidSubtotal)} more from the{' '}
                          <Link to="/menu" className="font-bold text-forest underline underline-offset-2">
                            menu
                          </Link>
                          , or switch to collection.
                        </span>
                      </p>
                    )}
                  </div>
                )}

                {orderType === 'collection' && (
                  <div className="mt-6 flex items-start gap-3 rounded-[1.2rem] border border-forest/10 bg-cream/70 p-4 text-sm text-charcoal/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-gold/15 text-gold-deep">
                      <MapPin size={17} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold text-forest">{site.name}</p>
                      <p>{site.address}</p>
                      <p className="mt-1 text-xs text-charcoal/55">There is no minimum order for collection. Please collect within our opening hours.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: customer details */}
            {currentStep.id === 'details' && (
              <div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">Who is this order for?</h2>
                <p className="mt-2 text-sm text-charcoal/65">We only use these details to prepare and deliver your order.</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="field-label">
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      className="field-input"
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      {...register('fullName')}
                    />
                    <FieldError id="fullName-error" message={errors.fullName?.message} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="field-label">
                      Phone number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="e.g. 07700 900123"
                      className="field-input"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                      {...register('phone')}
                    />
                    <FieldError id="phone-error" message={errors.phone?.message} />
                    {!errors.phone && (
                      <p id="phone-hint" className="field-hint">
                        In case we need to check anything about your order.
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">
                      Email <span className="font-medium normal-case tracking-normal text-charcoal/45">(optional)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      className="field-input"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      {...register('email')}
                    />
                    <FieldError id="email-error" message={errors.email?.message} />
                  </div>
                </div>
                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-[1.2rem] border border-forest/10 bg-cream/60 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors duration-300 hover:border-gold/45">
                  <input
                    type="checkbox"
                    checked={rememberDetails}
                    onChange={(event) => setRememberDetails(event.target.checked)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#07513d]"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-forest">Remember these details on this device</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-charcoal/60">
                      Pre-fills your name, phone and delivery address next time. Saved only in this browser — never on a
                      server. You can edit or remove them in Account.
                    </span>
                  </span>
                </label>
                <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-charcoal/55">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  We never store card details on this website. Card payments are handled by our payment provider.
                </p>
              </div>
            )}

            {/* Step 3: delivery or collection details */}
            {currentStep.id === 'address' && (
              <div>
                {orderType === 'delivery' ? (
                  <>
                    <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">Where should we deliver?</h2>
                    <p className="mt-2 text-sm text-charcoal/65">
                      Delivering to <strong className="font-semibold text-forest">{area.name}</strong> ({formatPrice(area.charge)}).
                    </p>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="addressLine1" className="field-label">
                          House number &amp; street <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="addressLine1"
                          type="text"
                          autoComplete="address-line1"
                          className="field-input"
                          aria-invalid={errors.addressLine1 ? 'true' : 'false'}
                          aria-describedby={errors.addressLine1 ? 'addressLine1-error' : undefined}
                          {...register('addressLine1')}
                        />
                        <FieldError id="addressLine1-error" message={errors.addressLine1?.message} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="addressLine2" className="field-label">
                          Address line 2 <span className="font-medium normal-case tracking-normal text-charcoal/45">(optional)</span>
                        </label>
                        <input id="addressLine2" type="text" autoComplete="address-line2" className="field-input" {...register('addressLine2')} />
                      </div>
                      <div>
                        <label htmlFor="town" className="field-label">
                          Town or village <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="town"
                          type="text"
                          autoComplete="address-level2"
                          className="field-input"
                          aria-invalid={errors.town ? 'true' : 'false'}
                          aria-describedby={errors.town ? 'town-error' : undefined}
                          {...register('town')}
                        />
                        <FieldError id="town-error" message={errors.town?.message} />
                      </div>
                      <div>
                        <label htmlFor="postcode" className="field-label">
                          Postcode <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="postcode"
                          type="text"
                          autoComplete="postal-code"
                          className="field-input uppercase"
                          aria-invalid={errors.postcode ? 'true' : 'false'}
                          aria-describedby={errors.postcode ? 'postcode-error' : undefined}
                          {...register('postcode')}
                        />
                        <FieldError id="postcode-error" message={errors.postcode?.message} />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">Collect from 25 Mill Street</h2>
                    <div className="mt-5 flex items-start gap-3 rounded-[1.2rem] border border-forest/10 bg-cream/70 p-4 text-sm text-charcoal/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-gold/15 text-gold-deep">
                        <MapPin size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-bold text-forest">{site.name}</p>
                        <p>{site.address}</p>
                        <ul className="mt-2 space-y-0.5 text-xs text-charcoal/60">
                          {site.hours.map((h) => (
                            <li key={h.label}>
                              {h.days}: {h.opens} – {h.closes}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}
                <div className="mt-6">
                  <label htmlFor="notes" className="field-label">
                    Order notes <span className="font-medium normal-case tracking-normal text-charcoal/45">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    className="field-input resize-y"
                    placeholder="Allergies, access instructions, doorbell details or anything else we should know…"
                    aria-invalid={errors.notes ? 'true' : 'false'}
                    aria-describedby={errors.notes ? 'notes-error' : 'notes-hint'}
                    {...register('notes')}
                  />
                  <FieldError id="notes-error" message={errors.notes?.message} />
                  {!errors.notes && (
                    <p id="notes-hint" className="field-hint">
                      For serious allergies please call us on {site.phoneDisplay} so we can talk it through.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: summary */}
            {currentStep.id === 'summary' && (
              <div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">Check your order</h2>
                <p className="mt-2 text-sm text-charcoal/65">Make sure everything is right before moving to payment.</p>

                <ul className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
                  {lines.map((line) => (
                    <li key={line.key} className="flex items-start gap-3 py-3.5">
                      <div className="media-frame h-14 w-14 shrink-0 self-start rounded-[0.85rem] border border-forest/10">
                        <SmartImage src={line.image} alt={line.name} className="h-full w-full" sizes="56px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-forest">
                          {line.quantity} × {line.name}
                          {line.variantLabel ? <span className="font-semibold text-charcoal/55"> · {line.variantLabel}</span> : null}
                        </p>
                        {line.selections?.length > 0 && (
                          <p className="mt-0.5 text-[0.72rem] leading-snug text-charcoal/60">
                            {line.selections.map((s) => s.text).join(' · ')}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 font-display text-[1.2rem] font-semibold leading-none tabular-nums text-forest">
                        {line.type === 'reward' ? '£0.00' : formatPrice(line.unitPrice * line.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <CheckoutReviewDetails control={control} orderType={orderType} areaName={area.name} />
              </div>
            )}

            {/* Step 5: payment */}
            {currentStep.id === 'payment' && (
              <div>
                <h2 className="font-display text-[1.9rem] font-semibold leading-[1.05] text-forest sm:text-4xl">How would you like to pay?</h2>
                <p className="mt-2 text-sm text-charcoal/65">
                  Choose a payment method, then place your order. Your order is only confirmed once our team or payment provider
                  accepts it.
                </p>

                <div className="mt-6 grid gap-3" role="radiogroup" aria-label="Payment method">
                  {paymentMethods.map((method) => {
                    const active = paymentMethod === method.id;
                    const Icon = method.id === 'card' ? CreditCard : Banknote;
                    return (
                      <label
                        key={method.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-[1.2rem] border p-4 transition duration-300 ease-[var(--ease-lux)] focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 ${
                          active
                            ? 'border-forest bg-gradient-to-br from-cream-light via-white/80 to-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_18px_30px_-24px_rgba(7,81,61,0.6)]'
                            : 'border-forest/12 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] hover:border-gold/70 hover:bg-white'
                        }`}
                      >
                        <input type="radio" value={method.id} className="sr-only" {...register('paymentMethod')} />
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] ${
                            active
                              ? 'border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                              : 'border border-gold/30 bg-gold/12 text-gold-deep'
                          }`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="font-display text-2xl font-semibold leading-none text-forest">{method.label}</span>
                            {active && (
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                                <Check size={13} aria-hidden="true" />
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-charcoal/65">{method.description}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>

                {!isOrderingConfigured && (
                  <div className="mt-6 rounded-[1.2rem] border border-gold/45 bg-gradient-to-br from-gold/20 via-gold/10 to-cream-light p-4 text-sm leading-relaxed text-charcoal/80 shadow-[var(--shadow-gold)]" role="status">
                    <p className="flex items-start gap-2 font-bold text-forest">
                      <AlertTriangle size={17} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                      Online ordering is not connected yet
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                      No payment has been taken and no order will be placed through this website until the ordering service is
                      connected. To order now, please call us on{' '}
                      <a href={site.phoneHref} className="font-bold text-forest underline underline-offset-2">
                        {site.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                )}

                {order.status === 'error' && order.error && (
                  <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-800" role="alert">
                    <p className="flex items-start gap-2 font-bold">
                      <AlertTriangle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                      Your order has not been confirmed
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed">{order.error}</p>
                    <a href={site.phoneHref} className="btn btn-primary btn-sm mt-3">
                      <Phone size={14} aria-hidden="true" />
                      Call {site.phoneDisplay}
                    </a>
                  </div>
                )}

                {order.status === 'redirecting' && (
                  <p className="mt-5 rounded-2xl border border-forest/15 bg-cream/70 p-4 text-sm font-semibold text-forest" role="status" aria-live="polite">
                    Taking you to our secure payment provider…
                  </p>
                )}

                <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-charcoal/55">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  By placing your order you confirm the details above are correct and accept that prices and availability are
                  confirmed by the restaurant. Card details are never entered on or stored by this website.
                </p>
              </div>
            )}

            {/* Navigation (tablet and desktop; phones use the fixed action bar below) */}
            <div className="mt-8 hidden flex-col-reverse gap-3 border-t border-forest/10 pt-6 sm:flex sm:flex-row sm:items-center sm:justify-between">
              {stepIndex > 0 ? (
                <button type="button" onClick={goBack} disabled={isBusy} className="btn btn-outline">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back
                </button>
              ) : (
                <Link to="/cart" className="btn btn-outline">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to basket
                </Link>
              )}

              {isLast ? (
                <button type="submit" className="btn btn-gold btn-lg" disabled={isBusy}>
                  {isBusy ? (
                    'Placing order…'
                  ) : (
                    <>
                      <ShieldCheck size={17} aria-hidden="true" />
                      Place order · {formatPrice(total)}
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentStep.id === 'type' && belowDeliveryMinimum}
                  className="btn btn-primary btn-lg"
                >
                  Continue
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Order summary sidebar */}
          <aside className="lg:sticky lg:top-[calc(var(--header-height)+1.25rem)]">
            <div className="checkout-bill glass-light rounded-[1.6rem] p-5 sm:p-6">
              <p className="checkout-bill-tag" aria-hidden="true">Order estimate</p>
              <h2 className="text-2xl text-forest">Order summary</h2>
              <div className="rule-gold mt-3" aria-hidden="true" />
              <ul className="mt-4 max-h-56 space-y-2.5 overflow-y-auto pr-1 text-sm scroll-thin">
                {lines.map((line) => (
                  <li key={line.key} className="flex items-start justify-between gap-3">
                    <span className="min-w-0 text-charcoal/75">
                      <strong className="font-bold text-forest">{line.quantity}×</strong> {line.name}
                      {line.variantLabel ? <span className="text-charcoal/50"> · {line.variantLabel}</span> : null}
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums text-charcoal/75">
                      {line.type === 'reward' ? 'Free' : formatPrice(line.unitPrice * line.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-forest/10 pt-4 text-sm">
                {discount > 0 && (
                  <>
                    <div className="flex items-center justify-between text-charcoal/60">
                      <dt>Goods subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(goodsSubtotal)}</dd>
                    </div>
                    <div className="flex items-center justify-between font-semibold text-gold-deep">
                      <dt>Complimentary voucher</dt>
                      <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                    </div>
                  </>
                )}
                <div className="flex items-center justify-between text-charcoal/70">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(paidSubtotal)}</dd>
                </div>
                <div className="flex items-center justify-between text-charcoal/70">
                  <dt>{orderType === 'delivery' ? `Delivery · ${area.name}` : 'Collection'}</dt>
                  <dd className="tabular-nums">
                    {orderType === 'delivery' ? formatPrice(deliveryCharge ?? 0) : 'Free'}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-forest/10 pt-3.5 text-forest">
                  <dt className="text-sm font-extrabold uppercase tracking-[0.08em]">Total</dt>
                  <dd className="font-display text-[1.9rem] font-semibold leading-none tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>
              <a
                href={site.phoneHref}
                className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-full border border-forest/15 bg-white/55 px-4 py-2.5 text-xs font-bold text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition duration-300 hover:border-forest hover:bg-gradient-to-b hover:from-forest-soft hover:to-forest-deep hover:text-cream-light active:translate-y-px active:scale-[0.98]"
              >
                <Phone size={14} aria-hidden="true" />
                Prefer to order by phone? {site.phoneDisplay}
              </a>
            </div>
          </aside>
        </form>
        </div>

        {/* Fixed mobile action bar: always shows the live total */}
        <div className="checkout-mobile-bar safe-bottom-gap fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-cream-light/95 px-5 pt-3 shadow-[0_-12px_30px_-22px_rgba(7,81,61,0.45)] backdrop-blur-md sm:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-charcoal/50">
                Total · {orderType === 'delivery' ? 'incl. delivery' : 'collection'}
              </p>
              <p className="font-display text-[1.8rem] font-semibold leading-none text-forest">{formatPrice(total)}</p>
            </div>
            {isLast ? (
              <button
                type="submit"
                form="checkout-form"
                className="btn btn-gold btn-lg w-auto shrink-0 !px-5"
                disabled={isBusy}
              >
                {isBusy ? (
                  'Placing…'
                ) : (
                  <>
                    <ShieldCheck size={17} aria-hidden="true" />
                    Place order
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                disabled={currentStep.id === 'type' && belowDeliveryMinimum}
                className="btn btn-primary btn-lg w-auto shrink-0 !px-5"
              >
                Continue
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

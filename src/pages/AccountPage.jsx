import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  Info,
  LogIn,
  MapPin,
  Package,
  Pencil,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { prefersReducedMotion } from '../hooks/useMediaQuery';
import {
  clearProfile,
  clearSavedDetails,
  saveProfile,
  selectOrderHistory,
  selectSavedDelivery,
  selectUserProfile,
} from '../features/user/userSlice';
import { deliveryAreaMap, deliveryAreas, MIN_ORDER_DELIVERY } from '../features/menu/data/delivery';
import { getOpeningStatus, site } from '../features/menu/data/site';
import { formatPrice } from '../features/menu/menuSelectors';

const phoneRegex = /^[0-9+()\-\s]{9,18}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const privacyNotes = [
  {
    title: 'Prices & availability',
    text: 'Menu prices, offers and availability are taken from our printed menu and are subject to change. Images are representative.',
  },
  {
    title: 'Delivery & vouchers',
    text: `Delivery minimum order is ${formatPrice(MIN_ORDER_DELIVERY)}; the delivery charge depends on your area and is shown before you order. Complimentary vouchers are on request only, one per order, and not available with meal deals.`,
  },
  {
    title: 'Allergens',
    text: 'Full allergen information is available on request — please call us before ordering if you have a dietary requirement.',
  },
  {
    title: 'Payments',
    text: 'Card details are never entered on or stored by this website. Payments are handled by our payment provider once online ordering is connected.',
  },
  {
    title: 'This device only',
    text: 'There is no online account service yet. Any profile or delivery details you choose to save here are stored only in this browser (local storage) and are never sent to a server. Clearing your browser data removes them.',
  },
  {
    title: 'Your basket',
    text: 'Your basket is kept in this browser so it is still here when you come back. No payment is taken until your order is confirmed by the restaurant.',
  },
];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

function QuickLink({ icon: Icon, title, subtitle, target }) {
  return (
    <button
      type="button"
      onClick={() => scrollToId(target)}
      className="account-tab group flex min-h-[68px] min-w-0 items-center gap-3 rounded-[0.7rem] border border-forest/10 bg-cream-light px-3.5 py-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_-24px_rgba(37,37,31,0.55)] hover:border-gold/55 hover:shadow-[0_24px_40px_-28px_rgba(7,81,61,0.5)] active:scale-[0.98]"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
        <Icon size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.82rem] font-extrabold leading-tight text-forest">{title}</span>
        <span className="mt-0.5 block truncate text-[0.68rem] leading-snug text-charcoal/55">{subtitle}</span>
      </span>
      <ArrowRight size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
    </button>
  );
}

export default function AccountPage() {
  usePageMeta({
    title: 'Account & Saved Details',
    description:
      'Your Godfather Food account area — saved delivery details on this device, order history, contact options and terms. Online accounts are not connected yet.',
    path: '/account',
  });

  const dispatch = useDispatch();
  const profile = useSelector(selectUserProfile);
  const savedDelivery = useSelector(selectSavedDelivery);
  const orderHistory = useSelector(selectOrderHistory);
  const status = getOpeningStatus();
  const lastOrder = orderHistory[0] || null;

  const [authNotice, setAuthNotice] = useState(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ fullName: '', phone: '', email: '' });
  const [formError, setFormError] = useState('');

  const startEditing = () => {
    setDraft({
      fullName: profile?.fullName || '',
      phone: profile?.phone || '',
      email: profile?.email || '',
    });
    setFormError('');
    setEditing(true);
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();
    const fullName = draft.fullName.trim();
    const phone = draft.phone.trim();
    const email = draft.email.trim();
    if (fullName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!phoneRegex.test(phone)) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (email && !emailRegex.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    dispatch(saveProfile({ fullName, phone, email }));
    setEditing(false);
    setFormError('');
  };

  const initials = (profile?.fullName || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const savedArea = savedDelivery?.areaId ? deliveryAreaMap[savedDelivery.areaId] : null;

  return (
    <div className="bg-cream">
      {/* Compact app-style account header */}
      <section className="surface-forest relative overflow-hidden rounded-b-[1.9rem]">
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-16 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full border border-gold/15" aria-hidden="true" />
        <div className="container-lux relative pb-6 pt-5 sm:pb-9 sm:pt-8">
          <div className="account-hero-card pointer-events-none hidden xl:block" aria-hidden="true">
            <span className="account-hero-chip" />
            <em>GF</em>
            <p>The Godfather Food</p>
            <i>Device local · 25 Mill Street</i>
          </div>
          <span className="eyebrow eyebrow-light">Your account</span>
          <h1 className="mt-3 font-display text-[2.2rem] font-semibold leading-[0.95] text-cream-light sm:text-5xl">
            Account
          </h1>
          <p className="mt-2 max-w-md text-[0.82rem] leading-relaxed text-cream/70 sm:text-sm">
            Your device-local profile, saved delivery details and everything else in one place.
          </p>
        </div>
      </section>

      <div className="relative overflow-hidden pb-10 pt-5 sm:pt-8 lg:pb-14">
        <div className="ambient-gold pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
        <div className="ambient-forest pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
      <div className="container-lux relative">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-5 lg:gap-6">
          {/* Profile / Sign in */}
          <section
            aria-labelledby="account-profile-heading"
            className="account-pass glass-light relative overflow-hidden rounded-[1.7rem] p-4 sm:p-6"
          >
            <span className="account-pass-ornament" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <h2 id="account-profile-heading" className="sr-only">
                Customer profile
              </h2>
              <span className="badge badge-soft">
                {profile ? 'Saved on this device' : 'Guest checkout'}
              </span>
            </div>

            {profile && !editing ? (
              <>
                <div className="mt-1 flex items-center gap-4">
                  <span
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.25rem] border border-gold/50 bg-gradient-to-b from-forest-soft to-forest-deep font-display text-2xl font-semibold text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_16px_26px_-16px_rgba(7,81,61,0.8)]"
                    aria-hidden="true"
                  >
                    {initials || <User size={26} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-[1.7rem] font-semibold leading-none text-forest">{profile.fullName}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] font-semibold text-charcoal/70">
                      <Phone size={13} className="shrink-0 text-gold-deep" aria-hidden="true" />
                      {profile.phone}
                    </p>
                    {profile.email && (
                      <p className="mt-0.5 truncate text-[0.78rem] text-charcoal/55">{profile.email}</p>
                    )}
                  </div>
                </div>
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-cream/70 px-3 py-2.5 text-[0.72rem] leading-relaxed text-charcoal/60">
                  <Info size={14} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  These details are remembered only in this browser. They are not an online account and are not stored on a
                  server.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button type="button" onClick={startEditing} className="btn btn-outline btn-sm">
                    <Pencil size={14} aria-hidden="true" />
                    Edit details
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(clearProfile())}
                    className="btn btn-outline btn-sm"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    Forget profile
                  </button>
                </div>
              </>
            ) : profile && editing ? (
              <form onSubmit={handleSaveProfile} noValidate className="mt-3">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="account-name" className="field-label">
                      Full name
                    </label>
                    <input
                      id="account-name"
                      type="text"
                      autoComplete="name"
                      className="field-input"
                      value={draft.fullName}
                      onChange={(event) => setDraft((prev) => ({ ...prev, fullName: event.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="account-phone" className="field-label">
                      Phone number
                    </label>
                    <input
                      id="account-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      className="field-input"
                      value={draft.phone}
                      onChange={(event) => setDraft((prev) => ({ ...prev, phone: event.target.value }))}
                    />
                  </div>
                  <div>
                    <label htmlFor="account-email" className="field-label">
                      Email <span className="font-medium normal-case tracking-normal text-charcoal/45">(optional)</span>
                    </label>
                    <input
                      id="account-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      className="field-input"
                      value={draft.email}
                      onChange={(event) => setDraft((prev) => ({ ...prev, email: event.target.value }))}
                    />
                  </div>
                </div>
                {formError && (
                  <p className="field-error" role="alert">
                    {formError}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="submit" className="btn btn-primary btn-sm">
                    <Check size={14} aria-hidden="true" />
                    Save details
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="btn btn-outline btn-sm">
                    <X size={14} aria-hidden="true" />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.25rem] border border-gold/45 bg-gradient-to-b from-gold-light/70 to-gold/30 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
                    aria-hidden="true"
                  >
                    <User size={28} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[1.7rem] font-semibold leading-none text-forest">Welcome to The Godfather</p>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-charcoal/60">
                      You&apos;re browsing as a guest. No account is needed to order — just choose delivery or collection at
                      checkout.
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAuthNotice('signin')}
                    aria-expanded={authNotice === 'signin'}
                    className="btn btn-primary w-full !px-3"
                  >
                    <LogIn size={15} aria-hidden="true" />
                    Sign in
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthNotice('register')}
                    aria-expanded={authNotice === 'register'}
                    className="btn btn-outline w-full !px-3"
                  >
                    <UserPlus size={15} aria-hidden="true" />
                    Register
                  </button>
                </div>

                {authNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3.5 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3.5"
                  >
                    <p className="flex items-center gap-2 text-sm font-extrabold text-forest">
                      <Info size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
                      {authNotice === 'signin' ? 'Sign in is not available yet' : 'Registration is not available yet'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70">
                      This is a front-end account screen only — online accounts are not connected yet and no password is
                      collected here. You can still order as a guest, and checkout can remember your details on this device
                      for next time. To order by phone, call{' '}
                      <a href={site.phoneHref} className="whitespace-nowrap font-bold text-forest underline underline-offset-2">
                        {site.phoneDisplay}
                      </a>
                      .
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Link to="/menu" className="btn btn-primary btn-sm">
                        Browse the menu
                      </Link>
                      <button type="button" onClick={() => setAuthNotice(null)} className="btn btn-outline btn-sm">
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>

          {/* Quick links */}
          <nav aria-label="Account shortcuts" className="grid grid-cols-1 gap-2.5 min-[520px]:grid-cols-2 lg:grid-cols-4">
            <QuickLink icon={Package} title="My Orders" subtitle={lastOrder ? 'Latest order' : 'No orders yet'} target="account-orders" />
            <QuickLink icon={MapPin} title="Delivery details" subtitle={savedDelivery ? 'Saved address' : 'Nothing saved'} target="account-delivery" />
            <QuickLink icon={Phone} title="Contact" subtitle="Call or visit us" target="account-contact" />
            <QuickLink icon={FileText} title="Terms & privacy" subtitle="How things work" target="account-terms" />
          </nav>

          {/* My Orders / Order History */}
          <section
            id="account-orders"
            aria-labelledby="account-orders-heading"
            className="account-section info-card-interactive scroll-mt-[calc(var(--header-height)+1rem)] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-deep">My orders</p>
                <h2 id="account-orders-heading" className="mt-1 font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">
                  Order history
                </h2>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] border border-gold/35 bg-gold/15 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                <ShoppingBag size={19} aria-hidden="true" />
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-dashed border-forest/20 bg-cream/60 px-4 py-6 text-center">
              <p className="font-display text-[1.4rem] font-semibold leading-none text-forest">No orders saved yet</p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-charcoal/60">
                Online ordering is not connected yet, so there is no order history to show. When online ordering goes live,
                your confirmed orders will appear here. Until then, call us on{' '}
                <a href={site.phoneHref} className="whitespace-nowrap font-bold text-forest underline underline-offset-2">
                  {site.phoneDisplay}
                </a>{' '}
                to place an order.
              </p>
            </div>
          </section>

          {/* Saved delivery details */}
          <section
            id="account-delivery"
            aria-labelledby="account-delivery-heading"
            className="account-section info-card-interactive scroll-mt-[calc(var(--header-height)+1rem)] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-deep">Saved on this device</p>
                <h2 id="account-delivery-heading" className="mt-1 font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">
                  Saved delivery details
                </h2>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] border border-gold/35 bg-gold/15 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                <MapPin size={19} aria-hidden="true" />
              </span>
            </div>

            {savedDelivery ? (
              <>
                <div className="mt-4 rounded-2xl border border-forest/10 bg-cream/60 p-4">
                  <p className="text-sm font-extrabold leading-snug text-forest">
                    {savedDelivery.addressLine1}
                    {savedDelivery.addressLine2 ? `, ${savedDelivery.addressLine2}` : ''}
                  </p>
                  <p className="mt-0.5 text-sm text-charcoal/70">
                    {savedDelivery.town}, {savedDelivery.postcode}
                  </p>
                  {savedArea && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-forest/8 px-2.5 py-1 text-[0.68rem] font-bold text-forest">
                      <MapPin size={12} className="text-gold-deep" aria-hidden="true" />
                      {savedArea.name} · Delivery {formatPrice(savedArea.charge)}
                    </p>
                  )}
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <Link to="/menu" className="btn btn-primary btn-sm">
                    Start an order
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <button type="button" onClick={() => dispatch(clearSavedDetails())} className="btn btn-outline btn-sm">
                    <Trash2 size={14} aria-hidden="true" />
                    Remove address
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-forest/20 bg-cream/60 px-4 py-6 text-center">
                <p className="font-display text-[1.4rem] font-semibold leading-none text-forest">Nothing saved yet</p>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-charcoal/60">
                  At checkout, tick &ldquo;Remember these details on this device&rdquo; and your name, phone number and
                  delivery address will be saved here in this browser for next time. You can remove them whenever you like.
                </p>
              </div>
            )}
            <p className="mt-3 flex items-start gap-2 text-[0.7rem] leading-relaxed text-charcoal/50">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
              Saved delivery details stay in this browser and are only used to pre-fill your checkout. Delivery areas:{' '}
              {deliveryAreas.map((area) => area.name).join(', ')}.
            </p>
          </section>

          {/* Contact restaurant */}
          <section
            id="account-contact"
            aria-labelledby="account-contact-heading"
            className="account-section info-card-interactive scroll-mt-[calc(var(--header-height)+1rem)] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-deep">Need a hand?</p>
                <h2 id="account-contact-heading" className="mt-1 font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">
                  Contact restaurant
                </h2>
              </div>
              <span
                className={`badge ${status.isOpen ? 'badge-house' : 'badge-soft'} mt-1 shrink-0`}
              >
                {status.label}
              </span>
            </div>

            <div className="mt-4 grid gap-2.5">
              <a
                href={site.phoneHref}
                className="card-lift group flex min-h-[56px] items-center gap-3 rounded-[1.1rem] border border-forest/10 bg-cream/70 px-3.5 py-3 hover:border-gold/55 hover:bg-white/80 active:scale-[0.99]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.8rem] bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.66rem] font-bold uppercase tracking-[0.14em] text-charcoal/45">Call to order</span>
                  <span className="block font-display text-[1.4rem] font-semibold leading-tight text-forest">{site.phoneDisplay}</span>
                </span>
                <ArrowRight size={16} className="shrink-0 text-gold-deep" aria-hidden="true" />
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream/60 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-bold text-forest">{site.name}</p>
                  <p className="text-charcoal/70">{site.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream/60 px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/8 text-forest">
                  <Clock size={17} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 text-[0.8rem] text-charcoal/75">
                  {site.hours.map((h) => (
                    <p key={h.label}>
                      <strong className="font-bold text-forest">{h.days}:</strong> {h.opens} – {h.closes}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <Link to="/contact" className="btn btn-outline btn-sm">
                Contact page
              </Link>
              <Link to="/about" className="btn btn-outline btn-sm">
                About us
              </Link>
            </div>
          </section>

          {/* Terms & Privacy */}
          <section
            id="account-terms"
            aria-labelledby="account-terms-heading"
            className="account-section info-card-interactive scroll-mt-[calc(var(--header-height)+1rem)] p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-deep">The small print</p>
                <h2 id="account-terms-heading" className="mt-1 font-display text-[1.9rem] font-semibold leading-none text-forest sm:text-3xl">
                  Terms &amp; privacy
                </h2>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] border border-gold/35 bg-gold/15 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                <FileText size={19} aria-hidden="true" />
              </span>
            </div>

            <dl className="mt-4 space-y-3">
              {privacyNotes.map((note) => (
                <div key={note.title} className="rounded-[1.1rem] border border-forest/10 bg-cream/60 px-4 py-3 transition-colors duration-300 hover:border-gold/40 hover:bg-cream/85">
                  <dt className="flex items-center gap-2 text-[0.8rem] font-extrabold text-forest">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {note.title}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-charcoal/65">{note.text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.68rem] leading-relaxed text-charcoal/45">
              {site.name} · {site.address} · {site.website}
            </p>
          </section>
        </div>
      </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { ArrowRight, ArrowUpRight, CalendarClock, Check, Clock, Copy, Info, MapPin, Phone, ShoppingBag, Truck, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal';
import { MIN_ORDER_DELIVERY } from '../features/menu/data/delivery';
import {
  selectStorefrontDeliveryAreas,
  selectStorefrontOpeningStatus,
  selectStorefrontSite,
  selectStorefrontTheme,
} from '../features/storefront/storefrontSlice';
import { formatPrice } from '../features/menu/menuSelectors';

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  document.body.removeChild(area);
}

export default function ContactPage() {
  usePageMeta({
    title: 'Contact & Opening Hours',
    description:
      'Contact The Godfather Food, 25 Mill St, Driffield, YO25 6TN. Call 01377 272 632. Open Sunday–Thursday 3:30 PM–11:00 PM and Friday–Saturday 3:30 PM–1:00 AM. Delivery charges and allergen information.',
    path: '/contact',
  });

  const [copied, setCopied] = useState(false);
  const site = useSelector(selectStorefrontSite);
  const theme = useSelector(selectStorefrontTheme);
  const deliveryAreas = useSelector(selectStorefrontDeliveryAreas);
  const status = useSelector(selectStorefrontOpeningStatus);
  const minDeliveryOrder = theme?.minDeliveryOrder ? Number(theme.minDeliveryOrder) : MIN_ORDER_DELIVERY;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`;

  const handleCopyAddress = async () => {
    try {
      await copyText(`${site.name}, ${site.address}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-cream">
      <section
        data-edit-block='{"type":"PAGE_SECTION","pageCode":"CONTACT","sectionCode":"HERO"}'
        className="surface-forest relative overflow-hidden"
      >
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="app-promo-glow pointer-events-none absolute -right-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-8 h-[320px] w-[320px] rounded-full border border-gold/15" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-24 -top-20 h-72 w-72 rounded-full border border-gold/10" aria-hidden="true" />
        <span className="contact-hero-watermark hidden lg:block" aria-hidden="true">
          01377 272 632
        </span>
        <div className="container-lux relative z-[2] py-14 sm:py-16 lg:py-20">
          <div className="animate-fade-up">
          <span className="eyebrow eyebrow-light">Get in touch</span>
          <h1 className="mt-4 max-w-3xl text-balance text-[clamp(2.5rem,10.6vw,3.25rem)] leading-[0.96] text-cream-light sm:mt-5 sm:text-6xl sm:leading-[0.94] lg:text-7xl">
            We are just a call away,
            <em className="block font-display italic text-gold-light">or find us on Mill Street.</em>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-[0.95rem] leading-relaxed text-cream/70 sm:mt-5 sm:text-base">
            The quickest way to order or ask a question is to call our team. You can also browse the full menu and order
            online when our ordering service is available.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href={site.phoneHref} className="btn btn-gold btn-lg">
              <Phone size={17} aria-hidden="true" />
              Call {site.phoneDisplay}
            </a>
            <Link to="/menu" className="btn btn-outline-light btn-lg">
              Browse the menu
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          </div>
        </div>
      </section>

      <div className="container-lux relative py-14 sm:py-16 lg:py-20">
        <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6" stagger={0.085} amount={0.1}>
          <StaggerItem as="article" y={16} data-tab="01 · Call" className="contact-card group flex flex-col p-5 pt-7 sm:p-7 sm:pt-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_24px_-14px_rgba(7,81,61,0.8)]">
              <Phone size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[1.9rem] leading-none text-forest sm:mt-5 sm:text-3xl">Call us</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
              Place an order, ask about a dish or check delivery to your village.
            </p>
            <a
              href={site.phoneHref}
              className="icon-hover mt-3 inline-flex min-h-11 items-center gap-2 font-display text-[2rem] font-semibold leading-none text-forest underline decoration-gold/50 decoration-1 underline-offset-[6px] transition hover:text-gold-deep sm:mt-4"
            >
              {site.phoneDisplay}
            </a>
            <p className="mt-auto pt-3 text-xs text-charcoal/55">Online: {site.website}</p>
          </StaggerItem>

          <StaggerItem as="article" y={16} data-tab="02 · Visit" className="contact-card group flex flex-col p-5 pt-7 sm:p-7 sm:pt-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-gold/40 bg-gradient-to-b from-gold-light to-gold text-charcoal shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_24px_-14px_rgba(168,134,75,0.8)]">
              <MapPin size={20} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[1.9rem] leading-none text-forest sm:mt-5 sm:text-3xl">Visit us</h2>
            <address className="mt-2 text-sm not-italic leading-relaxed text-charcoal/70">
              <strong className="block font-bold text-forest">{site.name}</strong>
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Open in maps
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <button type="button" onClick={handleCopyAddress} className="btn btn-outline btn-sm" aria-live="polite">
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? 'Address copied' : 'Copy address'}
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-charcoal/55">
              Collection orders can be picked up from the counter — there is no minimum order for collection.
            </p>
          </StaggerItem>

          <StaggerItem
            as="article"
            y={16}
            data-tab="03 · Hours"
            className="contact-card group flex flex-col p-5 pt-7 sm:col-span-2 sm:p-7 sm:pt-8 lg:col-span-1"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-[1rem] border border-gold/35 bg-gold/15 text-gold-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
                <Clock size={20} aria-hidden="true" />
              </span>
              <p className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-forest/[0.04] px-3 py-1.5 text-[0.7rem] font-bold text-forest">
                <span className={`h-2 w-2 rounded-full ${status.isOpen ? 'animate-soft-pulse bg-gold' : 'bg-charcoal/30'}`} aria-hidden="true" />
                {status.label} · Today {status.todayHours}
              </p>
            </div>
            <h2 className="mt-4 text-[1.9rem] leading-none text-forest sm:mt-5 sm:text-3xl">Opening hours</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {site.hours.map((h) => (
                <div key={h.label} className="flex items-center justify-between gap-4 border-b border-forest/10 pb-3 last:border-b-0 last:pb-0">
                  <dt className="flex items-center gap-2 text-charcoal/70">
                    <CalendarClock size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
                    {h.days}
                  </dt>
                  <dd className="shrink-0 text-right font-bold text-forest">
                    {h.opens} – {h.closes}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/55">{site.orderNote}</p>
          </StaggerItem>
        </Stagger>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal
            as="section"
            className="contact-ratecard relative overflow-hidden p-5 sm:rounded-[1.8rem] sm:p-8"
            aria-labelledby="delivery-charges-heading"
          >
            <div className="ambient-gold pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
            <SectionHeading
              eyebrow="Delivery area"
              title={
                <span id="delivery-charges-heading" className="text-[1.9rem] sm:text-4xl">
                  Delivery charges
                </span>
              }
              lead={`We deliver across Driffield and the surrounding villages. Delivery orders have a minimum of ${formatPrice(minDeliveryOrder)}.`}
            />
            <ul className="relative mt-6 space-y-2 sm:mt-7">
              {deliveryAreas.map((area) => (
                <li key={area.id} className="contact-rate-row">
                  <span className="flex min-w-0 items-center gap-2.5 text-sm font-semibold leading-snug text-forest">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                      <Truck size={15} aria-hidden="true" />
                    </span>
                    {area.name}
                  </span>
                  <span className="shrink-0 rounded-full border border-white/10 bg-gradient-to-b from-forest to-forest-deep px-3.5 py-1.5 font-display text-lg font-semibold leading-none text-cream-light shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_14px_-10px_rgba(7,81,61,0.8)]">
                    {formatPrice(area.charge)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-charcoal/55">
              Your delivery charge is added at checkout once you choose your area. If your address is outside these areas,
              please call us to check whether we can deliver.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5 sm:space-y-6">
            <section
              data-edit-block='{"type":"FOOTER"}'
              className="allergen-label relative overflow-hidden rounded-[1.5rem] border border-gold/40 bg-gradient-to-br from-gold/20 via-gold/10 to-cream-light p-5 shadow-[var(--shadow-gold)] sm:rounded-[1.8rem] sm:p-8"
              aria-labelledby="allergen-heading"
            >
              <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25" aria-hidden="true" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-[1rem] border border-white/15 bg-gradient-to-b from-forest-soft to-forest-deep text-gold-light shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_14px_24px_-14px_rgba(7,81,61,0.8)]">
                <Info size={20} aria-hidden="true" />
              </span>
              <h2 id="allergen-heading" className="relative mt-4 text-[1.9rem] leading-[1.05] text-forest sm:mt-5 sm:text-3xl">
                Allergies &amp; dietary requirements
              </h2>
              <p className="relative mt-3 text-sm leading-relaxed text-charcoal/75">{site.allergenNote}</p>
              <p className="relative mt-3 text-sm leading-relaxed text-charcoal/75">
                Dishes marked with a <strong className="font-bold text-forest">V</strong> on the menu are vegetarian, exactly as
                printed. For serious allergies, please call us on{' '}
                <a href={site.phoneHref} className="inline-flex min-h-11 items-center font-bold text-forest underline underline-offset-2 sm:min-h-0">
                  {site.phoneDisplay}
                </a>{' '}
                before ordering so our kitchen can advise you.
              </p>
            </section>

            <section
              data-tab="04 · Online"
              className="contact-card relative p-5 pt-7 sm:rounded-[1.8rem] sm:p-8 sm:pt-9"
              aria-labelledby="ordering-help-heading"
            >
              <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
                <span className="ambient-forest absolute -bottom-20 -left-16 block h-56 w-56 rounded-full opacity-60 blur-2xl" />
              </span>
              <p className="relative text-[0.64rem] font-bold uppercase tracking-[0.2em] text-gold-deep">Before you order</p>
              <h2 id="ordering-help-heading" className="relative mt-1.5 text-[1.9rem] leading-[1.05] text-forest sm:text-3xl">
                Ordering online
              </h2>
              <div className="rule-gold relative mt-4" aria-hidden="true" />
              <ul className="contact-timeline relative mt-4 space-y-3.5 text-sm leading-relaxed text-charcoal/70">
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                    <UtensilsCrossed size={15} aria-hidden="true" />
                  </span>
                  <span className="pt-1">Build your basket from all 213 dishes, configure meal deals and request a complimentary voucher where you qualify.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                    <ShoppingBag size={15} aria-hidden="true" />
                  </span>
                  <span className="pt-1">Orders are only confirmed once our ordering service accepts them. If online ordering is unavailable, you will never be shown a fake confirmation.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[0.7rem] border border-gold/30 bg-gold/12 text-gold-deep">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  <span>
                    Need help right now? Call{' '}
                    <a href={site.phoneHref} className="inline-flex min-h-11 items-center font-bold text-forest underline underline-offset-2 sm:min-h-0">
                      {site.phoneDisplay}
                    </a>{' '}
                    and our team will take your order over the phone.
                  </span>
                </li>
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

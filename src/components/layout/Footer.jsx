import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Clock, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { selectCartCount } from '../../features/cart/cartSlice';
import {
  selectStorefrontDeliveryAreas,
  selectStorefrontNavLinks,
  selectStorefrontSite,
  selectStorefrontTheme,
} from '../../features/storefront/storefrontSlice';
import { formatPrice } from '../../features/menu/menuSelectors';

export function Footer() {
  const { pathname } = useLocation();
  const cartCount = useSelector(selectCartCount);
  const site = useSelector(selectStorefrontSite);
  const theme = useSelector(selectStorefrontTheme);
  const navLinks = useSelector((s) => selectStorefrontNavLinks(s, 'FOOTER'));
  const deliveryAreas = useSelector(selectStorefrontDeliveryAreas);
  const focusedRoute = pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  const cartWithBar = pathname === '/cart' && cartCount > 0;
  // Keep the compact footer clear of the fixed app bars: the bottom tab bar,
  // the sticky "Proceed to Checkout" bar on a filled cart, or the checkout CTA.
  const mobileBottomPad = focusedRoute
    ? 'pb-[calc(env(safe-area-inset-bottom,0px)+7rem)]'
    : cartWithBar
      ? 'pb-[calc(var(--bottom-nav-offset)+8.5rem)]'
      : 'pb-[var(--bottom-nav-offset)]';

  return (
    <footer
      data-edit-block='{"type":"FOOTER"}'
      className={`surface-forest relative mt-auto overflow-hidden ${mobileBottomPad} lg:pb-0`}
    >
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="ambient-gold pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full opacity-50 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full border border-gold/10" aria-hidden="true" />
      <div className="container-lux relative hidden py-12 sm:py-16 lg:block">
        <div className="grid gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="The Godfather Food — home">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-[1.05rem] border border-gold/50 bg-gradient-to-b from-forest-soft to-forest-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_14px_24px_-14px_rgba(0,0,0,0.7)] sm:h-14 sm:w-14">
                <BrandLogo sizes="56px" eager={false} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-[1.7rem] font-semibold leading-none text-cream-light sm:text-3xl">
                  {site.shortName}
                </span>
                <span className="mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.26em] text-gold-light sm:text-[0.62rem]">
                  {theme?.tagline || 'Driffield · Est. 2010'}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/70 sm:mt-5">
              {theme?.footerDescription || `${site.tagline}. Freshly made in Driffield for delivery and collection — from hand-stretched pizzas to our clay-oven Indian kitchen.`}
            </p>
            <p className="mt-4 font-display text-xl italic text-gold-light sm:mt-5">
              {theme?.footerTagline || 'Fresh Food · Happy People'}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-2.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              <span className="h-px w-5 bg-gold/70" aria-hidden="true" />
              Explore
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 text-sm sm:mt-5 sm:block sm:space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="inline-flex min-h-11 items-center text-cream/70 transition-colors duration-300 hover:text-gold-light sm:min-h-0">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/cart" className="inline-flex min-h-11 items-center text-cream/75 transition hover:text-gold-light sm:min-h-0">
                  Your basket
                </Link>
              </li>
              <li>
                <Link to="/account" className="inline-flex min-h-11 items-center text-cream/75 transition hover:text-gold-light sm:min-h-0">
                  Your account
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              <span className="h-px w-5 bg-gold/70" aria-hidden="true" />
              Opening hours
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-cream/75 sm:mt-5 sm:space-y-4">
              {site.hours.map((h) => (
                <li key={h.label} className="flex items-start gap-3">
                  <Clock size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    <strong className="block font-semibold text-cream-light">{h.days}</strong>
                    {h.opens} – {h.closes}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-cream/50 sm:mt-5">{site.orderNote}</p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-2.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.22em] text-gold-light">
              <span className="h-px w-5 bg-gold/70" aria-hidden="true" />
              Find us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/75 sm:mt-5 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li>
                <a href={site.phoneHref} className="icon-hover inline-flex min-h-11 items-center gap-3 font-semibold text-cream-light transition hover:text-gold-light sm:min-h-0">
                  <Phone size={16} className="shrink-0 text-gold" aria-hidden="true" />
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-cream/55 sm:mt-5">
              Delivery minimum {formatPrice(7)}. Charges from {formatPrice(deliveryAreas[0].charge)} in Driffield up to{' '}
              {formatPrice(deliveryAreas[deliveryAreas.length - 1].charge)} for Burton Agnes &amp; N. Frod.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gold/20 pt-6 sm:mt-12">
          <p className="text-xs leading-relaxed text-cream/50">{site.allergenNote}</p>
          <div className="mt-4 flex flex-col gap-2 text-[0.7rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
            <p>{theme?.copyrightText || `© ${new Date().getFullYear()} ${site.name}, Driffield. All rights reserved.`}</p>
            <p>{theme?.priceDisclaimer || 'Menu prices and availability are subject to change. Images are representative.'}</p>
          </div>
        </div>
      </div>

      {/* App shell compact footer (below 1024px) — full directory stays on desktop */}
      <div className="container-lux relative py-6 lg:hidden">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <p className="font-display text-[1.2rem] font-semibold leading-none text-cream-light">
            The Godfather <span className="italic text-gold-light">Food</span>
          </p>
          <p className="text-[0.68rem] leading-relaxed text-cream/55">
            © {new Date().getFullYear()} The Godfather Food · 25 Mill St, Driffield, YO25 6TN
          </p>
          <p className="max-w-md text-[0.64rem] leading-relaxed text-cream/40">
            Menu prices and availability are subject to change. Images are representative. Full allergen information is
            available on request.
          </p>
        </div>
      </div>
    </footer>
  );
}

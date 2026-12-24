import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, MapPin, Phone, ShoppingBag, Store, Truck } from 'lucide-react';
import { useSelector } from 'react-redux';
import { BrandLogo } from '../ui/BrandLogo';
import { selectCartCount } from '../../features/cart/cartSlice';
import { deliveryAreaMap, deliveryAreas } from '../../features/menu/data/delivery';
import { navLinks, site } from '../../features/menu/data/site';
import { formatPrice } from '../../features/menu/menuSelectors';
import { useUIStore } from '../../stores/uiStore';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function Header() {
  // Desktop-only liquid-glass capsule; phones/tablets keep the solid two-row app bar.
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const cartCount = useSelector(selectCartCount);
  const cartArrivalSeq = useUIStore((s) => s.cartArrivalSeq);
  const openCart = useUIStore((s) => s.openCart);
  const openMobileMenu = useUIStore((s) => s.openMobileMenu);
  const openAreaPicker = useUIStore((s) => s.openAreaPicker);
  const orderType = useSelector((s) => s.checkout.orderType);
  const areaId = useSelector((s) => s.checkout.areaId);
  const areaChosen = useSelector((s) => s.checkout.areaChosen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 8);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const cartLabel = `Open basket, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`;
  const area = deliveryAreaMap[areaId] || deliveryAreas[0];
  const isCollection = orderType === 'collection';
  const StatusIcon = isCollection ? Store : areaChosen ? Truck : MapPin;
  const statusLabel = isCollection ? 'Collection' : areaChosen ? 'Delivering to' : 'Delivery';
  const statusValue = isCollection
    ? '25 Mill St, Driffield'
    : areaChosen
      ? `${area.name} · ${formatPrice(area.charge)}`
      : 'Select your delivery area';

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 lg:pointer-events-none lg:border-b-0 lg:bg-transparent lg:py-3 lg:shadow-none lg:backdrop-blur-none ${
        scrolled
          ? 'border-forest/12 bg-cream-light/95 shadow-[0_12px_30px_-24px_rgba(7,81,61,0.55)]'
          : 'border-forest/5 bg-cream-light/90'
      }`}
    >
      <div className="container-lux lg:max-w-none lg:px-4 xl:px-5">
        {/* Phones + tablets: solid app bar row. Desktop (lg+): liquid-glass capsule with logo, centred nav and cart pill.
            The desktop capsule is a little wider than the page container; the header band stays transparent. */}
        <div className={`${isDesktop ? 'liquid-glass ' : ''}flex h-[var(--header-row-height)] items-center justify-between gap-3 sm:gap-4 lg:pointer-events-auto lg:mx-auto lg:grid lg:w-full lg:max-w-[1400px] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-5 lg:rounded-full lg:px-5 xl:gap-6 xl:px-7`}>
          <Link
            to="/"
            className="group flex min-w-0 items-center gap-2 sm:gap-2.5 lg:justify-self-start lg:gap-3"
            aria-label="The Godfather Food — home"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-forest shadow-sm transition-transform duration-300 group-hover:scale-105 min-[380px]:h-10 min-[380px]:w-10 sm:h-11 sm:w-11 lg:h-11 lg:w-11">
              <BrandLogo sizes="(min-width: 1024px) 44px, (min-width: 640px) 44px, 40px" eager />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-[1.32rem] font-semibold leading-none tracking-[-0.01em] text-forest min-[380px]:text-[1.45rem] sm:text-[1.65rem] lg:text-[1.72rem]">
                The Godfather
              </span>
              <span className="mt-1 hidden text-[0.56rem] font-bold uppercase tracking-[0.26em] text-gold-deep min-[360px]:block sm:text-[0.58rem] lg:hidden">
                Driffield · Est. 2010
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-5 lg:flex lg:justify-self-center xl:gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `link-underline whitespace-nowrap text-[0.88rem] font-semibold tracking-[-0.005em] transition-colors xl:text-[0.92rem] ${
                    isActive ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/account"
              className={({ isActive }) =>
                `link-underline whitespace-nowrap text-[0.88rem] font-semibold tracking-[-0.005em] transition-colors xl:text-[0.92rem] ${
                  isActive ? 'text-forest' : 'text-charcoal/80 hover:text-forest'
                }`
              }
            >
              Account
            </NavLink>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:justify-self-end lg:gap-2.5">
            <a
              href={site.phoneHref}
              className="icon-hover hidden items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-2.5 text-xs font-bold tracking-wide text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_18px_-14px_rgba(7,81,61,0.45)] transition hover:border-white hover:bg-white/85 active:scale-[0.97] xl:inline-flex"
            >
              <Phone size={14} aria-hidden="true" />
              {site.phoneDisplay}
            </a>

            {/* App shell (phones + tablets): compact cart icon with live count */}
            <button
              type="button"
              onClick={openCart}
              data-cart-target="header"
              className="icon-hover relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream-light shadow-[0_12px_24px_-16px_rgba(7,81,61,0.9)] transition duration-200 hover:bg-forest-deep active:scale-95 lg:hidden"
              aria-label={cartLabel}
            >
              <span
                key={cartArrivalSeq}
                data-cart-icon
                className={`relative inline-flex items-center justify-center ${cartArrivalSeq > 0 ? 'cart-bag-arrive' : ''}`}
                aria-hidden="true"
              >
                {cartArrivalSeq > 0 && <span className="cart-bag-glow" aria-hidden="true" />}
                <ShoppingBag size={18} className="relative z-10" aria-hidden="true" />
              </span>
              <span
                key={cartCount}
                className={`absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[0.66rem] font-extrabold leading-none ${
                  cartCount > 0 ? 'animate-badge-pop bg-gold text-charcoal' : 'bg-cream-light text-forest ring-1 ring-forest/15'
                }`}
                aria-hidden="true"
              >
                {cartCount}
              </span>
            </button>

            {/* Desktop: frosted glass cart pill inside the capsule */}
            <button
              type="button"
              onClick={openCart}
              data-cart-target="header"
              className="icon-hover relative hidden items-center gap-2.5 rounded-full border border-white/80 bg-white/70 py-2 pl-4 pr-2.5 text-sm font-bold tracking-[-0.01em] text-forest shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(255,255,255,0.35),0_10px_22px_-14px_rgba(7,81,61,0.5)] transition hover:border-white hover:bg-white/90 active:scale-[0.97] lg:inline-flex"
              aria-label={cartLabel}
            >
              <span
                key={cartArrivalSeq}
                data-cart-icon
                className={`relative inline-flex items-center justify-center ${cartArrivalSeq > 0 ? 'cart-bag-arrive' : ''}`}
                aria-hidden="true"
              >
                {cartArrivalSeq > 0 && <span className="cart-bag-glow" aria-hidden="true" />}
                <ShoppingBag size={17} className="relative z-10" aria-hidden="true" />
              </span>
              <span>Cart</span>
              <span
                key={cartCount}
                className={`flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[0.75rem] font-extrabold tabular-nums transition-colors ${
                  cartCount > 0 ? 'animate-badge-pop bg-gold text-charcoal' : 'bg-forest text-cream-light'
                }`}
                aria-hidden="true"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              className="icon-btn lg:hidden"
              onClick={openMobileMenu}
              aria-label="Open navigation menu"
            >
              <span className="menu-toggle-lines flex flex-col items-end gap-[5px]" aria-hidden="true">
                <span className="block h-[1.5px] w-5 rounded-full bg-current" />
                <span className="block h-[1.5px] w-3.5 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* App shell delivery status row: Delivering to / Collection + Change */}
      <div className="border-t border-forest/8 lg:hidden">
        <div className="container-lux">
          <button
            type="button"
            onClick={openAreaPicker}
            className="icon-hover flex min-h-[var(--delivery-bar-height)] w-full items-center justify-between gap-2 text-left"
            aria-label={`${statusLabel}: ${statusValue}. Change delivery or collection`}
          >
            <span className="flex min-w-0 items-center gap-2">
              <StatusIcon size={15} className="shrink-0 text-gold-deep" aria-hidden="true" />
              <span className="truncate text-[0.72rem] leading-none text-charcoal/60 min-[360px]:text-[0.76rem]">
                <span className={`font-semibold ${!isCollection && !areaChosen ? 'hidden min-[360px]:inline' : ''}`}>
                  {statusLabel}
                </span>
                <span className={`mx-1.5 text-charcoal/30 ${!isCollection && !areaChosen ? 'hidden min-[360px]:inline' : ''}`}>
                  ·
                </span>
                <span className={`font-extrabold ${!isCollection && !areaChosen ? 'text-gold-deep' : 'text-forest'}`}>
                  {statusValue}
                </span>
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-0.5 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-forest">
              Change
              <ChevronDown size={14} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

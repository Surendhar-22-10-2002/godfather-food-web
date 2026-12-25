import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileNav } from './MobileNav';
import { BottomNav } from './BottomNav';
import { FloatingCart } from './FloatingCart';
import { AddedToCartBar } from './AddedToCartBar';
import { AreaPickerSheet } from './AreaPickerSheet';
import { CartDrawer } from '../cart/CartDrawer';
import { ItemCustomizeModal } from '../menu/ItemCustomizeModal';
import { ScrollToTop } from '../ui/ScrollToTop';
import { AppPromoSection } from '../promo/AppPromoSection';
import { MobileAppPromo } from '../promo/MobileAppPromo';
import { SmoothNavigation } from './SmoothNavigation';
import { isEntranceSuppressed } from '../../features/motion/entranceGate';

/**
 * Keyed per pathname so each page instance captures — once, at mount — whether
 * it arrived through a View Transition. A normal page gets the CSS page fade,
 * a transitioned page skips the CSS entrance keyframes (the View Transition
 * itself is the entrance), and later re-renders of that page never replay it.
 */
function PageTransition({ children }) {
  const [viaViewTransition] = useState(() => isEntranceSuppressed());
  return <div className={viaViewTransition ? 'page-enter-vt' : 'animate-page-in'}>{children}</div>;
}

export function Layout() {
  const { pathname } = useLocation();
  const focusedRoute = pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  return (
    <>
      <SmoothNavigation />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream-light"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main-content" className="flex-1">
        {/* Opacity-only route fade: never creates a containing block for the
            fixed mobile CTAs inside pages, and is disabled for reduced motion. */}
        <PageTransition key={pathname}>
          <Outlet />
        </PageTransition>
      </main>
      {!focusedRoute && <AppPromoSection />}
      <Footer />
      <CartDrawer />
      <MobileNav />
      <ItemCustomizeModal />
      <BottomNav />
      <FloatingCart />
      <AddedToCartBar />
      <AreaPickerSheet />
      <MobileAppPromo />
      <ScrollToTop />
    </>
  );
}

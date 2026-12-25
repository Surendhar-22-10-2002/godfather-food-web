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

export function Layout() {
  const { pathname } = useLocation();
  const focusedRoute = pathname.startsWith('/checkout') || pathname.startsWith('/order-confirmation');
  return (
    <>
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
        <div key={pathname} className="animate-page-in">
          <Outlet />
        </div>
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

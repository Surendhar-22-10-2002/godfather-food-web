/**
 * Central route module loaders.
 *
 * Every page chunk is imported through this module so the router, the
 * prefetch-on-intent listeners and the idle prefetch pass all share one cache.
 * Once a route module resolves, its component is kept in `components` and the
 * next navigation renders it synchronously inside the View Transition commit
 * (no Suspense skeleton flash between pages).
 */
const routeLoaders = {
  home: () => import('../pages/HomePage'),
  menu: () => import('../pages/MenuPage'),
  offers: () => import('../pages/OffersPage'),
  cart: () => import('../pages/CartPage'),
  checkout: () => import('../pages/CheckoutPage'),
  confirmation: () => import('../pages/OrderConfirmationPage'),
  about: () => import('../pages/AboutPage'),
  contact: () => import('../pages/ContactPage'),
  account: () => import('../pages/AccountPage'),
  notFound: () => import('../pages/NotFoundPage'),
};

const PATH_ROUTES = new Map([
  ['/', 'home'],
  ['/menu', 'menu'],
  ['/offers', 'offers'],
  ['/cart', 'cart'],
  ['/checkout', 'checkout'],
  ['/order-confirmation', 'confirmation'],
  ['/about', 'about'],
  ['/contact', 'contact'],
  ['/account', 'account'],
]);

// Main header / dock destinations warmed in the background once the browser
// is idle. Checkout and confirmation stay on-demand (they pull form vendors).
export const PREFETCH_ROUTES = ['home', 'menu', 'offers', 'cart', 'about', 'contact', 'account'];

const promises = new Map();
const components = new Map();

export function routeKeyForPath(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return PATH_ROUTES.get(clean) || 'notFound';
}

export function getLoadedRoute(key) {
  return components.get(key) || null;
}

export function loadRoute(key) {
  const cached = components.get(key);
  if (cached) return Promise.resolve(cached);
  let pending = promises.get(key);
  if (!pending) {
    const loader = routeLoaders[key];
    if (!loader) return Promise.resolve(null);
    pending = loader().then(
      (module) => {
        const Component = module?.default || null;
        if (Component) components.set(key, Component);
        return Component;
      },
      (error) => {
        promises.delete(key);
        throw error;
      },
    );
    promises.set(key, pending);
  }
  return pending;
}

export function prefetchRoute(key) {
  if (components.has(key)) return Promise.resolve(components.get(key));
  return loadRoute(key);
}

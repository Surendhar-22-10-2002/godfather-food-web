import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';
import {
  PREFETCH_ROUTES,
  getLoadedRoute,
  loadRoute,
  prefetchRoute,
  routeKeyForPath,
} from '../../app/routeLoaders';
import {
  isSmoothTransitionActive,
  smoothNavigate,
  supportsViewTransitions,
} from '../../app/smoothTransition';

const OVERLAY_SELECTOR = '[role="dialog"], [aria-modal="true"], [data-no-smooth-nav]';
const NAV_LINK_SELECTOR =
  'header nav[aria-label="Main navigation"] a[href], nav[aria-label="App navigation"] a[href]';

/**
 * While a View Transition is playing, Chrome pauses DOM hit-testing (pointer
 * events land on <html>). To keep quick follow-up clicks on the main navs
 * working, find the nav link under the pointer from its box instead.
 */
function findNavLinkAt(x, y) {
  if (document.querySelector('[role="dialog"][aria-modal="true"]')) return null;
  const links = document.querySelectorAll(NAV_LINK_SELECTOR);
  let best = null;
  for (const link of links) {
    const rect = link.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
      best = link;
    }
  }
  return best;
}

function parseInternalUrl(anchor) {
  if (!anchor) return null;
  const href = anchor.getAttribute('href');
  if (!href) return null;
  const target = anchor.getAttribute('target');
  if (target && target !== '_self') return null;
  if (anchor.hasAttribute('download')) return null;
  let url;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  if (url.origin !== window.location.origin) return null;
  return url;
}

/**
 * Global smooth-navigation coordinator (renders nothing).
 *
 * - Delegated capture click listener routes internal anchor clicks through
 *   `document.startViewTransition` with a synchronous router commit.
 * - Links inside dialogs/drawers are left to React Router (so the overlay can
 *   close normally and is never frozen into a snapshot); if their page chunk
 *   is still loading it is warmed before navigating to avoid a skeleton flash.
 * - External links, hash-only links, modified clicks and `data-no-smooth-nav`
 *   are untouched.
 * - Route chunks are prefetched on pointer/focus/touch intent and, after the
 *   page is idle, for the main navigation destinations.
 */
export function SmoothNavigation() {
  const navigate = useNavigate();

  useEffect(() => {
    let navigationToken = 0;

    const onIntent = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!anchor) return;
      const url = parseInternalUrl(anchor);
      if (!url) return;
      prefetchRoute(routeKeyForPath(url.pathname)).catch(() => {});
    };

    const onClick = (event) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      let anchor = target.closest('a[href]');
      if (!anchor && isSmoothTransitionActive() && (target === document.documentElement || target === document.body)) {
        anchor = findNavLinkAt(event.clientX, event.clientY);
      }
      if (!anchor) return;
      if (anchor.dataset.noSmoothNav !== undefined) return;
      const url = parseInternalUrl(anchor);
      if (!url) return;

      const current = window.location;
      // Same page + same query: let hash links / React Router handle it.
      if (url.pathname === current.pathname && url.search === current.search) return;

      const key = routeKeyForPath(url.pathname);
      const destination = `${url.pathname}${url.search}${url.hash}`;
      const inOverlay = Boolean(anchor.closest(OVERLAY_SELECTOR));

      if (inOverlay || !supportsViewTransitions() || prefersReducedMotion()) {
        if (!getLoadedRoute(key)) {
          // Warm the chunk while the overlay's own onClick closes it, then
          // navigate ourselves (Link sees defaultPrevented and skips).
          event.preventDefault();
          const token = ++navigationToken;
          const go = () => {
            if (token === navigationToken) navigate(destination);
          };
          loadRoute(key).then(go, go);
        }
        return;
      }

      event.preventDefault();
      const token = ++navigationToken;
      const go = () => {
        if (token !== navigationToken) return;
        smoothNavigate(() => navigate(destination));
      };
      if (getLoadedRoute(key)) {
        go();
      } else {
        loadRoute(key).then(go, go);
      }
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerover', onIntent, { capture: true, passive: true });
    document.addEventListener('focusin', onIntent, true);
    document.addEventListener('touchstart', onIntent, { capture: true, passive: true });

    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerover', onIntent, { capture: true });
      document.removeEventListener('focusin', onIntent, true);
      document.removeEventListener('touchstart', onIntent, { capture: true });
    };
  }, [navigate]);

  useEffect(() => {
    const connection = typeof navigator !== 'undefined' ? navigator.connection : null;
    if (connection?.saveData) return undefined;
    if (connection?.effectiveType && /(^|-)2g$/.test(connection.effectiveType)) return undefined;

    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const run = () => {
      if (cancelled) return;
      (async () => {
        for (const key of PREFETCH_ROUTES) {
          if (cancelled) return;
          try {
            await prefetchRoute(key);
          } catch {
            // Prefetch is best-effort; navigation retries the import.
          }
        }
      })();
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(run, { timeout: 2500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }
    timeoutId = window.setTimeout(run, 1100);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, []);

  return null;
}

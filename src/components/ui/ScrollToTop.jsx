import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }, 80);
      return () => window.clearTimeout(timer);
    }
    // useLayoutEffect + 'instant' resets the scroll position before paint (and
    // before the View Transition captures the incoming snapshot), bypassing
    // the global `scroll-behavior: smooth` on route changes.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

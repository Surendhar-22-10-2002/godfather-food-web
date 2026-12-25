import { flushSync } from 'react-dom';
import { prefersReducedMotion } from '../hooks/useMediaQuery';
import { setEntranceSuppressed } from '../features/motion/entranceGate';

let sequence = 0;
let active = false;
let safetyTimer = 0;

export function supportsViewTransitions() {
  return typeof document !== 'undefined' && typeof document.startViewTransition === 'function';
}

export function isSmoothTransitionActive() {
  return active;
}

/**
 * Runs a router state update inside a View Transition when the browser
 * supports it (and the visitor has not asked for reduced motion).
 *
 * `update` must trigger the React Router navigation; it is committed with
 * flushSync inside the View Transition update callback so the new DOM is in
 * place before the browser captures the incoming snapshot. A short-lived gate
 * suppresses mount-time entrance animations during the commit so nothing is
 * captured at opacity: 0.
 */
export function smoothNavigate(update) {
  if (typeof update !== 'function') return;
  if (!supportsViewTransitions() || prefersReducedMotion()) {
    update();
    return;
  }

  const token = ++sequence;
  const finish = () => {
    if (token !== sequence) return;
    active = false;
    setEntranceSuppressed(false);
    if (safetyTimer) {
      window.clearTimeout(safetyTimer);
      safetyTimer = 0;
    }
  };
  const armSafetyTimer = (delay) => {
    if (safetyTimer) window.clearTimeout(safetyTimer);
    safetyTimer = window.setTimeout(finish, delay);
  };

  let transition;
  try {
    active = true;
    armSafetyTimer(4000);
    // A transition started while another is running makes the browser skip the
    // old one (its `finished` rejects) and crossfade from the current page.
    transition = document.startViewTransition(() => {
      setEntranceSuppressed(true);
      armSafetyTimer(1600);
      flushSync(update);
    });
  } catch {
    active = false;
    setEntranceSuppressed(false);
    if (safetyTimer) {
      window.clearTimeout(safetyTimer);
      safetyTimer = 0;
    }
    update();
    return;
  }

  // Skipped / timed-out transitions reject these promises; consume them so a
  // rapid second navigation never logs an unhandled rejection.
  transition?.ready?.catch(() => {});
  transition?.updateCallbackDone?.catch(() => {});
  transition?.finished?.then(finish, finish);
}

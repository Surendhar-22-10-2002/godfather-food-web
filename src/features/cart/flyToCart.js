/**
 * Fly-to-cart animation helper.
 *
 * Clones the rendered dish image into a temporary `position: fixed` layer and
 * glides it along a quadratic Bézier curve into the visible header basket icon.
 * Only `transform` and `opacity` are written, and only from one requestAnimationFrame
 * loop — no React state, no layout reads inside the loop, no extra dependencies.
 *
 * Rapid clicks are safe: a new flight from the same source replaces the previous
 * one, at most `MAX_FLIGHTS` clones can be alive at once, and every clone removes
 * itself when it lands (or is cancelled). Reduced-motion visitors skip the flight
 * entirely and just get the instant basket updates.
 */

const MAX_FLIGHTS = 3;
const DEFAULT_DURATION_DESKTOP = 580;
const DEFAULT_DURATION_MOBILE = 460;

const flights = new Set();

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
}

/** Centre point of the visible basket target (floating cart on desktop, dock tab on mobile). */
function findCartTarget() {
  const targets = document.querySelectorAll('[data-cart-target]');
  for (const el of targets) {
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const icon = el.querySelector('[data-cart-icon]');
    const iconRect = icon ? icon.getBoundingClientRect() : null;
    const r = iconRect && iconRect.width > 0 && iconRect.height > 0 ? iconRect : rect;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }
  return null;
}

/**
 * @param {object} options
 * @param {Element|null} options.sourceEl Element whose rendered <img> is cloned (card media frame / modal image frame).
 * @param {number} [options.duration] Optional override in ms (clamped 240–900).
 * @param {() => void} [options.onArrive] Called once when the clone lands in the basket.
 * @returns {boolean} True when a flight was started.
 */
export function flyToCart({ sourceEl, duration, onArrive } = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (!sourceEl || typeof sourceEl.getBoundingClientRect !== 'function') return false;
  if (prefersReducedMotion()) return false;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const sourceRect = sourceEl.getBoundingClientRect();
  if (sourceRect.width < 12 || sourceRect.height < 12) return false;
  // Source scrolled completely out of view (e.g. a long customise form): skip the flight.
  if (sourceRect.bottom <= 0 || sourceRect.top >= vh || sourceRect.right <= 0 || sourceRect.left >= vw) return false;

  const img = sourceEl.querySelector('img');
  const target = findCartTarget();
  if (!img || !target) return false;
  const src = img.currentSrc || img.src;
  if (!src) return false;

  // Replace any flight already using this source, then enforce the global cap so
  // rapid consecutive taps never pile up layers.
  for (const flight of Array.from(flights)) {
    if (flight.sourceEl === sourceEl) flight.cancel();
  }
  while (flights.size >= MAX_FLIGHTS) {
    const oldest = flights.values().next().value;
    if (!oldest) break;
    oldest.cancel();
  }

  const isCompact = vw < 1024;
  const total = Math.max(240, Math.min(900, Number(duration) || (isCompact ? DEFAULT_DURATION_MOBILE : DEFAULT_DURATION_DESKTOP)));

  const w = sourceRect.width;
  const h = sourceRect.height;
  const start = { x: sourceRect.left + w / 2, y: sourceRect.top + h / 2 };
  const end = { x: target.x, y: target.y };

  // Quadratic Bézier: control point bows outward from the straight line and is
  // clamped to the viewport so the arc never leaves the screen.
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.hypot(dx, dy) || 1;
  const bow = isCompact
    ? Math.min(110, Math.max(28, dist * 0.16))
    : Math.min(190, Math.max(44, dist * 0.24));
  const control = {
    x: Math.max(16, Math.min(vw - 16, start.x + dx * 0.45 + (-dy / dist) * bow)),
    y: Math.max(16, Math.min(vh - 16, start.y + dy * 0.45 + (dx / dist) * bow)),
  };

  const endScale = Math.max(0.12, Math.min(0.26, 30 / Math.max(w, h)));
  const direction = end.x >= start.x ? 1 : -1;

  // Temporary clone layer (image is reused from the already-decoded rendered card).
  const wrap = document.createElement('div');
  wrap.setAttribute('aria-hidden', 'true');
  wrap.dataset.flyToCart = 'true';
  wrap.style.cssText = [
    'position:fixed',
    'left:0',
    'top:0',
    `width:${w}px`,
    `height:${h}px`,
    'pointer-events:none',
    'z-index:100',
    'overflow:hidden',
    'border-radius:1rem',
    'border:1px solid rgba(255,255,255,0.6)',
    'box-shadow:0 26px 46px -20px rgba(4,57,43,0.65), 0 0 0 1px rgba(200,166,107,0.35)',
    'background:#e8dcc4',
    'will-change:transform,opacity',
    'transform-origin:50% 50%',
    `transform:translate3d(${(start.x - w / 2).toFixed(2)}px, ${(start.y - h / 2).toFixed(2)}px, 0) scale(1)`,
    'opacity:1',
  ].join(';');

  const clone = document.createElement('img');
  clone.src = src;
  clone.alt = '';
  clone.draggable = false;
  clone.decoding = 'async';
  clone.style.cssText = 'display:block;width:100%;height:100%;object-fit:cover;object-position:center;';
  wrap.appendChild(clone);

  let frame = 0;
  let startedAt = 0;
  let finished = false;

  const flight = {
    sourceEl,
    cancel: () => {
      if (finished) return;
      finished = true;
      if (frame) window.cancelAnimationFrame(frame);
      wrap.remove();
      flights.delete(flight);
    },
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    wrap.remove();
    flights.delete(flight);
    if (typeof onArrive === 'function') {
      try {
        onArrive();
      } catch {
        /* non-critical visual callback */
      }
    }
  };

  const step = (now) => {
    if (finished) return;
    if (!startedAt) startedAt = now;
    const t = Math.min(1, (now - startedAt) / total);
    const e = easeInOutCubic(t);
    const u = 1 - e;
    const x = u * u * start.x + 2 * u * e * control.x + e * e * end.x;
    const y = u * u * start.y + 2 * u * e * control.y + e * e * end.y;
    const scale = 1 - (1 - endScale) * (0.18 * e + 0.82 * e * e);
    const arc = Math.sin(Math.PI * t);
    const rotateZ = direction * 10 * arc;
    const rotateY = direction * 26 * t;
    const rotateX = 9 * arc;
    const opacity = t > 0.8 ? Math.max(0, 1 - (t - 0.8) / 0.2) : 1;

    wrap.style.transform = `translate3d(${(x - w / 2).toFixed(2)}px, ${(y - h / 2).toFixed(2)}px, 0) perspective(700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    wrap.style.opacity = opacity.toFixed(3);

    if (t >= 1) {
      finish();
      return;
    }
    frame = window.requestAnimationFrame(step);
  };

  document.body.appendChild(wrap);
  flights.add(flight);
  frame = window.requestAnimationFrame(step);
  return true;
}

/** Remove any clones still in flight (e.g. page unload / HMR). */
export function cancelAllFlights() {
  for (const flight of Array.from(flights)) flight.cancel();
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', cancelAllFlights);
}

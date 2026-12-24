import { useEffect, useRef } from 'react';

/**
 * Subtle pointer-driven parallax for a whole section. Writes normalised pointer
 * coordinates (-1..1) to `--px` / `--py` on the referenced element inside one
 * requestAnimationFrame, so React never re-renders on mouse movement.
 *
 * Only active for fine, hover-capable pointers and never for visitors who
 * prefer reduced motion. Returns the ref to attach to the section/element.
 */
export function usePointerParallax() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window.matchMedia !== 'function') return undefined;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return undefined;

    let frame = 0;
    let clientX = 0;
    let clientY = 0;
    let active = false;

    const write = (x, y) => {
      el.style.setProperty('--px', x.toFixed(3));
      el.style.setProperty('--py', y.toFixed(3));
    };

    const apply = () => {
      frame = 0;
      if (!active) {
        write(0, 0);
        return;
      }
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
      write(nx, ny);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onMove = (event) => {
      if (!fine.matches || reduced.matches) return;
      clientX = event.clientX;
      clientY = event.clientY;
      if (!active) {
        active = true;
        el.dataset.parallax = 'active';
      }
      schedule();
    };

    const onLeave = () => {
      if (!active) return;
      active = false;
      el.dataset.parallax = 'idle';
      schedule();
    };

    const onPreferenceChange = () => {
      if (!fine.matches || reduced.matches) onLeave();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);
    fine.addEventListener('change', onPreferenceChange);
    reduced.addEventListener('change', onPreferenceChange);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointercancel', onLeave);
      fine.removeEventListener('change', onPreferenceChange);
      reduced.removeEventListener('change', onPreferenceChange);
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
      delete el.dataset.parallax;
    };
  }, []);

  return ref;
}

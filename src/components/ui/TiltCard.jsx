import { useEffect, useRef } from 'react';

/**
 * Restrained pointer-driven 3D tilt for cards, stages and the phone mockup.
 * The tilt only runs on fine, hover-capable pointers and never for visitors who
 * prefer reduced motion. Pointer position is written as CSS custom properties
 * inside one requestAnimationFrame, so moving the pointer never re-renders React.
 */
export function TiltCard({
  as: Tag = 'div',
  children,
  className = '',
  max = 6,
  perspective = 1100,
  glare = true,
  style,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return undefined;

    let frame = 0;
    let rect = null;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      el.dataset.tilting = 'false';
      el.style.setProperty('--tilt-rx', '0deg');
      el.style.setProperty('--tilt-ry', '0deg');
      el.style.setProperty('--glare-o', '0');
    };

    const apply = () => {
      frame = 0;
      if (!rect || !rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((pointerX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((pointerY - rect.top) / rect.height) * 2 - 1));
      el.style.setProperty('--tilt-ry', `${(nx * max).toFixed(2)}deg`);
      el.style.setProperty('--tilt-rx', `${(-ny * max).toFixed(2)}deg`);
      el.style.setProperty('--glare-x', `${((nx + 1) * 50).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${((ny + 1) * 50).toFixed(1)}%`);
      el.style.setProperty('--glare-o', '1');
      el.dataset.tilting = 'true';
    };

    const onEnter = () => {
      rect = el.getBoundingClientRect();
    };

    const onMove = (event) => {
      if (!fine.matches || reduced.matches) return;
      if (!rect) rect = el.getBoundingClientRect();
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      rect = null;
      reset();
    };

    const onPreferenceChange = () => {
      if (!fine.matches || reduced.matches) onLeave();
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointercancel', onLeave);
    fine.addEventListener('change', onPreferenceChange);
    reduced.addEventListener('change', onPreferenceChange);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointercancel', onLeave);
      fine.removeEventListener('change', onPreferenceChange);
      reduced.removeEventListener('change', onPreferenceChange);
      el.style.removeProperty('--tilt-rx');
      el.style.removeProperty('--tilt-ry');
      el.style.removeProperty('--glare-x');
      el.style.removeProperty('--glare-y');
      el.style.removeProperty('--glare-o');
      delete el.dataset.tilting;
    };
  }, [max]);

  return (
    <Tag
      ref={ref}
      className={`tilt-body ${className}`}
      style={{ '--tilt-perspective': `${perspective}px`, ...style }}
      {...rest}
    >
      {children}
      {glare && <span className="tilt-glare" aria-hidden="true" />}
    </Tag>
  );
}

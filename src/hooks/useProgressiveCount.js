import { useEffect, useState } from 'react';

function scheduleIdle(callback) {
  if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(callback, { timeout: 80 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 16);
  return () => window.clearTimeout(id);
}

/**
 * Reveals a long list in small slices: the first `initial` items render
 * immediately, then the rest mount a few at a time in idle callbacks so a
 * 200+ card menu never blocks a click, keystroke or category switch.
 *
 * Pair with a `key` that changes when the list changes so the count restarts.
 */
export function useProgressiveCount(total, { initial = 12, batch = 8 } = {}) {
  const [count, setCount] = useState(() => Math.min(initial, total));

  // Mount the remaining cards in small idle slices.
  useEffect(() => {
    if (count >= total) return undefined;
    let cancelled = false;
    const cancel = scheduleIdle(() => {
      if (!cancelled) setCount((current) => Math.min(total, current + batch));
    });
    return () => {
      cancelled = true;
      cancel();
    };
  }, [count, total, batch]);

  return Math.min(count, total);
}

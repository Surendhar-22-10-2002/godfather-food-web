import { lazy, Suspense, useState } from 'react';

const OfferConfigPanel = lazy(() =>
  import('./OfferConfigPanel').then((module) => ({ default: module.OfferConfigPanel })),
);

/**
 * Defers the in-page meal-deal configurator chunk until a visitor actually
 * picks a deal. Once opened it stays mounted so the panel can close cleanly.
 */
export function LazyOfferConfigPanel({ deal, onClose }) {
  const [everOpened, setEverOpened] = useState(false);
  // Derived state: remember that the builder was opened at least once.
  if (deal && !everOpened) setEverOpened(true);

  if (!everOpened) return null;
  return (
    <Suspense fallback={null}>
      <OfferConfigPanel deal={deal} onClose={onClose} />
    </Suspense>
  );
}

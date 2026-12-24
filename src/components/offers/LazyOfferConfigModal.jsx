import { lazy, Suspense, useState } from 'react';

const OfferConfigModal = lazy(() =>
  import('./OfferConfigModal').then((module) => ({ default: module.OfferConfigModal })),
);

/**
 * Defers the meal-deal configurator chunk until a visitor actually opens a deal.
 * Once opened it stays mounted so the sheet's close animation can finish.
 */
export function LazyOfferConfigModal(props) {
  const { dealId } = props;
  const [everOpened, setEverOpened] = useState(false);
  // Derived state: remember that the sheet was opened at least once.
  if (dealId && !everOpened) setEverOpened(true);

  if (!everOpened) return null;
  return (
    <Suspense fallback={null}>
      <OfferConfigModal {...props} />
    </Suspense>
  );
}

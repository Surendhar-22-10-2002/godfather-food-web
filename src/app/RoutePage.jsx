import { useEffect, useState } from 'react';
import { RouteFallback } from '../components/ui/RouteFallback';
import { getLoadedRoute, loadRoute } from './routeLoaders';

/**
 * Renders a route page from the shared route-module cache. If the chunk has
 * already been prefetched, the page renders synchronously on the very first
 * render; otherwise the lightweight skeleton shows until the import resolves.
 * Each route mounts its own instance (keyed in App.jsx) so a prefetched page
 * never reuses another route's cached component.
 */
export function RoutePage({ routeKey }) {
  const [entry, setEntry] = useState(() => {
    const Component = getLoadedRoute(routeKey);
    return { Component, error: null };
  });

  useEffect(() => {
    if (entry.Component || entry.error) return undefined;
    let cancelled = false;
    loadRoute(routeKey).then(
      (Component) => {
        if (!cancelled) setEntry({ Component, error: null });
      },
      (error) => {
        if (!cancelled) setEntry({ Component: null, error });
      },
    );
    return () => {
      cancelled = true;
    };
  }, [routeKey, entry.Component, entry.error]);

  if (entry.error) throw entry.error;
  if (!entry.Component) return <RouteFallback />;
  return <entry.Component />;
}

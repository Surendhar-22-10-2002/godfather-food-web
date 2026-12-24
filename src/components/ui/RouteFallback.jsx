export function RouteFallback() {
  return (
    <div className="container-lux py-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page…</span>
      <div className="skeleton h-4 w-32" />
      <div className="skeleton mt-6 h-14 w-3/4 max-w-xl" />
      <div className="skeleton mt-4 h-4 w-full max-w-lg" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-3xl border border-forest/10 bg-cream-light p-4">
            <div className="skeleton aspect-[4/3] w-full" />
            <div className="skeleton mt-4 h-5 w-2/3" />
            <div className="skeleton mt-2 h-4 w-full" />
            <div className="skeleton mt-4 h-9 w-28" />
          </div>
        ))}
      </div>
    </div>
  );
}

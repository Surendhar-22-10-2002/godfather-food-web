import { useMemo, useState } from 'react';
import { imageManifest } from '../../features/images/imageManifest';

const FALLBACK_SRC = '/images/menu/spread.webp';

function buildSources(src) {
  const meta = imageManifest[src];
  if (!meta || !meta.widths?.length) return null;

  const dot = src.lastIndexOf('.');
  if (dot === -1) return null;
  const base = src.slice(0, dot);
  const widths = [...meta.widths].sort((a, b) => a - b);

  const webp = [...widths.map((w) => `${base}.${w}.webp ${w}w`), `${src} ${meta.width}w`].join(', ');
  // AVIF variants plus a full-size AVIF so large/retina screens never fall back
  // to a smaller candidate just because AVIF is preferred.
  const avif = meta.avif
    ? [...widths.map((w) => `${base}.${w}.avif ${w}w`), `${base}.full.avif ${meta.width}w`].join(', ')
    : null;

  return { webp, avif, width: meta.width, height: meta.height };
}

/**
 * Responsive image wrapper. Serves AVIF/WebP variants from the generated
 * manifest when available, falls back to the original file, and finally to a
 * safe placeholder if an image fails to load.
 */
export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  width,
  height,
  sizes = '100vw',
  fetchPriority,
  fit = 'cover',
  transparent = false,
}) {
  // Eager images (the LCP hero / promo banner) paint as soon as they decode:
  // the 700 ms opacity fade is reserved for below-the-fold lazy images so it
  // never delays Largest Contentful Paint.
  const [loaded, setLoaded] = useState(eager);
  const [failed, setFailed] = useState(false);
  const useFallback = failed || !src;
  const finalSrc = useFallback ? FALLBACK_SRC : src;
  const sources = useMemo(() => (useFallback ? null : buildSources(src)), [useFallback, src]);

  return (
    <div className={`${/(^|\s)(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative '}overflow-hidden ${transparent ? '' : 'bg-cream-deep'} ${className}`}>
      <picture className="block h-full w-full">
        {sources?.avif && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
        {sources?.webp && <source type="image/webp" srcSet={sources.webp} sizes={sizes} />}
        <img
          src={finalSrc}
          alt={alt}
          width={width ?? sources?.width}
          height={height ?? sources?.height}
          sizes={sources ? sizes : undefined}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={fetchPriority ?? (eager ? 'high' : 'low')}
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (!failed) {
              setFailed(true);
              setLoaded(true);
            }
          }}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      </picture>
      {/* Only the eager hero/promo slot animates while loading. Lazy offscreen
          cards keep a static placeholder so no shimmer runs offscreen. */}
      {!loaded && !transparent && eager && <div className="absolute inset-0 animate-shimmer" aria-hidden="true" />}
    </div>
  );
}

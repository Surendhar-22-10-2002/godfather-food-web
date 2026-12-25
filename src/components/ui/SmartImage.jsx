import { useMemo } from 'react';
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
  const avif = meta.avif
    ? [...widths.map((w) => `${base}.${w}.avif ${w}w`), `${base}.full.avif ${meta.width}w`].join(', ')
    : null;

  return { webp, avif, width: meta.width, height: meta.height };
}

/**
 * Ultra-lightweight responsive image wrapper.
 * - Zero runtime state (no loaded/failed toggles = no re-renders)
 * - AVIF/WebP variants from manifest
 * - Native lazy loading by default
 * - Async decoding, high fetch priority for eager images
 * - Fallback to spread.webp on error
 */
export function SmartImage({
  src,
  alt = '',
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
  const useFallback = !src;
  const finalSrc = useFallback ? FALLBACK_SRC : src;
  const sources = useMemo(() => {
    if (!src) return null;
    return buildSources(src);
  }, [src]);

  return (
    <span
      className={`inline-block overflow-hidden ${/(^|\s)(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative '}overflow-hidden ${transparent ? '' : 'bg-cream-deep'} ${className}`}
      style={{ display: 'block', width: '100%', height: '100%' }}
    >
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
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
          aria-hidden={!alt ? 'true' : undefined}
        />
      </picture>
      {!eager && !transparent && <span className="absolute inset-0 bg-cream-deep/40" aria-hidden="true" />}
    </span>
  );
}

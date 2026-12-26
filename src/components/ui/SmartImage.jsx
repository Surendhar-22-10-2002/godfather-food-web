import { useLayoutEffect, useMemo, useRef, useState } from 'react';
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
 * Responsive image wrapper with a loading skeleton that only finishes once
 * the photo has actually loaded and decoded.
 * - Skeleton state is toggled on the DOM node (no re-renders on normal load)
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
  const [failed, setFailed] = useState(false);
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);
  const settledRef = useRef(false);
  const attemptRef = useRef(0);

  const useFallback = failed || !src;
  const finalSrc = useFallback ? FALLBACK_SRC : src;
  const sources = useMemo(() => {
    if (useFallback) return null;
    return buildSources(src);
  }, [useFallback, src]);

  // Cached images are already complete when the commit lands: reveal them
  // before first paint. Otherwise reset the skeleton whenever the source
  // changes so a swapped photo never hides behind the previous loaded state.
  useLayoutEffect(() => {
    attemptRef.current += 1;
    settledRef.current = false;
    const wrapper = wrapperRef.current;
    const img = imgRef.current;
    if (!wrapper) return;
    if (img && img.complete && img.naturalWidth > 0) {
      settledRef.current = true;
      wrapper.dataset.imgState = 'loaded';
    } else {
      wrapper.dataset.imgState = 'loading';
    }
  }, [finalSrc]);

  const handleLoad = (event) => {
    const img = event.currentTarget;
    const attempt = attemptRef.current;
    const reveal = () => {
      if (attempt !== attemptRef.current || settledRef.current) return;
      settledRef.current = true;
      if (wrapperRef.current) wrapperRef.current.dataset.imgState = 'loaded';
    };
    // Wait for the decoded frame where supported, then remove the skeleton.
    if (typeof img.decode === 'function') {
      img.decode().then(reveal, reveal);
    } else {
      reveal();
    }
  };

  const handleError = () => {
    if (!failed && src) {
      setFailed(true);
      return;
    }
    // Even the fallback failed: stop the skeleton instead of pulsing forever.
    settledRef.current = true;
    if (wrapperRef.current) wrapperRef.current.dataset.imgState = 'error';
  };

  return (
    <span
      ref={wrapperRef}
      data-img-state="loading"
      className={`smart-image inline-block overflow-hidden ${/(^|\s)(absolute|fixed)(\s|$)/.test(className) ? '' : 'relative '}overflow-hidden ${transparent ? '' : 'bg-cream-deep'} ${className}`}
      style={{ display: 'block', width: '100%', height: '100%' }}
    >
      <picture className="block h-full w-full">
        {sources?.avif && <source type="image/avif" srcSet={sources.avif} sizes={sizes} />}
        {sources?.webp && <source type="image/webp" srcSet={sources.webp} sizes={sizes} />}
        <img
          ref={imgRef}
          src={finalSrc}
          alt={alt}
          width={width ?? sources?.width}
          height={height ?? sources?.height}
          sizes={sources ? sizes : undefined}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={fetchPriority ?? (eager ? 'high' : 'low')}
          onLoad={handleLoad}
          onError={handleError}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
          aria-hidden={!alt ? 'true' : undefined}
        />
      </picture>
      <span className="smart-image-skeleton" aria-hidden="true" />
    </span>
  );
}

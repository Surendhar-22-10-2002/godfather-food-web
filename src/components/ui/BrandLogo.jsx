/**
 * Brand mark using the 96/192px AVIF & WebP variants so the header never
 * downloads the full 85 kB logo on a phone.
 */
export function BrandLogo({ sizes = '48px', className = '', eager = true, alt = '' }) {
  return (
    <picture className="block h-full w-full">
      <source
        type="image/avif"
        srcSet="/images/brand/logo.96.avif 96w, /images/brand/logo.192.avif 192w"
        sizes={sizes}
      />
      <img
        src="/images/brand/logo.96.webp"
        srcSet="/images/brand/logo.96.webp 96w, /images/brand/logo.192.webp 192w, /images/brand/logo.webp 520w"
        sizes={sizes}
        alt={alt}
        width="48"
        height="48"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        className={`h-full w-full object-cover ${className}`}
      />
    </picture>
  );
}

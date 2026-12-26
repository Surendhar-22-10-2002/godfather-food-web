const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const ENV_CLIENT_CODE = import.meta.env.VITE_CLIENT_CODE || '';
const ENV_BRAND_ID = import.meta.env.VITE_BRAND_ID || '';

/**
 * Resolves clientCode & brandId from URL query params (?clientCode=...&brandId=...)
 * first so a single centralized deployment can serve any client or Control Center iframe.
 */
function resolveTenantParams() {
  if (typeof window === 'undefined') {
    return { clientCode: ENV_CLIENT_CODE, brandId: ENV_BRAND_ID };
  }
  const search = new URLSearchParams(window.location.search);
  return {
    clientCode: search.get('clientCode') || ENV_CLIENT_CODE,
    brandId: search.get('brandId') || ENV_BRAND_ID,
  };
}

/**
 * Fetches the public storefront bundle from food-configuration-service.
 * Returns null cleanly when VITE_API_BASE_URL is unset or the backend is offline
 * so static fallback data continues rendering without errors.
 */
export async function fetchPublicStorefront() {
  if (!BASE_URL) return null;

  const { clientCode, brandId } = resolveTenantParams();
  const params = new URLSearchParams();
  if (clientCode) params.set('clientCode', clientCode);
  if (brandId) params.set('brandId', brandId);

  const query = params.toString();
  const url = `${BASE_URL.replace(/\/$/, '')}/configuration/v1/public/storefront${query ? `?${query}` : ''}`;

  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? json ?? null;
  } catch {
    return null;
  }
}

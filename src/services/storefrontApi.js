const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const CLIENT_CODE = import.meta.env.VITE_CLIENT_CODE || '';
const BRAND_ID = import.meta.env.VITE_BRAND_ID || '';

/**
 * Fetches the public storefront bundle from food-configuration-service.
 * Returns null cleanly when VITE_API_BASE_URL is unset or the backend is offline
 * so static fallback data continues rendering without errors.
 */
export async function fetchPublicStorefront() {
  if (!BASE_URL) return null;

  const params = new URLSearchParams();
  if (CLIENT_CODE) params.set('clientCode', CLIENT_CODE);
  if (BRAND_ID) params.set('brandId', BRAND_ID);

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

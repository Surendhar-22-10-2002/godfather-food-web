// Remembers that the visitor has dismissed (or acknowledged) the mobile app
// announcement so it never interrupts them again on this device.
const STORAGE_KEY = 'gf-app-promo-dismissed-v1';

export function isAppPromoDismissed() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function dismissAppPromo() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Storage can be blocked (private mode, embedded webviews). The popup still
    // closes for the rest of this visit; it simply cannot be remembered.
  }
}

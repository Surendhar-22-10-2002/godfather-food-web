import { useEffect } from 'react';
import { store } from '../../app/store';
import { fetchStorefrontThunk } from './storefrontSlice';

/**
 * Connects godfather-food-web to food-control-center's Website Builder iframe:
 * - Listens for STOREFRONT_REFRESH from parent to re-fetch live config without full reload.
 * - When ?editor=true is active, clicking sections with data-edit-block notifies the parent
 *   Control Center to open the corresponding Slide-Over Edit Drawer.
 */
export function EditorBridge() {
  useEffect(() => {
    const isEditor =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('editor') === 'true';

    const onMessage = (event) => {
      if (event.data?.type === 'STOREFRONT_REFRESH') {
        store.dispatch(fetchStorefrontThunk());
      }
    };
    window.addEventListener('message', onMessage);

    if (!isEditor) {
      return () => window.removeEventListener('message', onMessage);
    }

    const onClick = (event) => {
      const target = event.target?.closest?.('[data-edit-block]');
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        const payload = JSON.parse(target.getAttribute('data-edit-block'));
        window.parent?.postMessage({ type: 'STOREFRONT_SELECT_BLOCK', payload }, '*');
      } catch {
        // Ignore malformed edit metadata
      }
    };

    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  return null;
}

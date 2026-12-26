import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { store } from '../../app/store';
import { fetchStorefrontThunk } from './storefrontSlice';

/**
 * Connects godfather-food-web to food-control-center's Website Builder iframe:
 * - Listens for STOREFRONT_REFRESH from parent to re-fetch live config without full reload.
 * - Listens for STOREFRONT_NAVIGATE from parent to switch routes cleanly.
 * - When ?editor=true is active, highlights editable sections on hover and clicking
 *   any section with data-edit-block opens the centered Edit Popup in Control Center.
 */
export function EditorBridge() {
  const navigate = useNavigate();

  useEffect(() => {
    const isEditor =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('editor') === 'true';

    const onMessage = (event) => {
      if (event.data?.type === 'STOREFRONT_REFRESH') {
        store.dispatch(fetchStorefrontThunk());
      }
      if (event.data?.type === 'STOREFRONT_NAVIGATE' && event.data.path) {
        navigate({ pathname: event.data.path, search: window.location.search });
      }
    };
    window.addEventListener('message', onMessage);

    if (!isEditor) {
      return () => window.removeEventListener('message', onMessage);
    }

    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-storefront-editor-style', 'true');
    styleEl.textContent = `
      [data-edit-block] { position: relative; transition: outline-color 0.15s ease; }
      [data-edit-block]:hover { outline: 2px dashed #c8a66b !important; outline-offset: -2px; cursor: pointer !important; }
    `;
    document.head.appendChild(styleEl);

    const onClick = (event) => {
      const target = event.target?.closest?.('[data-edit-block]');
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      try {
        const payload = JSON.parse(target.getAttribute('data-edit-block'));
        window.parent?.postMessage(
          {
            type: 'STOREFRONT_SELECT_BLOCK',
            payload: {
              ...payload,
              anchor: { x: event.clientX, y: event.clientY },
            },
          },
          '*',
        );
      } catch {
        // Ignore malformed edit metadata
      }
    };

    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('click', onClick, true);
      styleEl.remove();
    };
  }, [navigate]);

  return null;
}

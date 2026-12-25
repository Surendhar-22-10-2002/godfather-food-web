import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { LazyMotionTag } from './LazyMotionTag';
import { LazyAnimatePresence } from './LazyAnimatePresence';
import { X } from 'lucide-react';
import { useDialogBehaviour } from '../../hooks/useDialogBehaviour';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const sizes = {
  sm: 'sm:max-w-lg',
  md: 'sm:max-w-2xl',
  lg: 'sm:max-w-4xl',
  xl: 'sm:max-w-5xl',
};

const EASE = [0.22, 1, 0.36, 1];

/**
 * Dialog that behaves as a premium bottom sheet on phones (slides up from the
 * bottom edge, drag handle, safe-area footer) and a centred modal on tablets
 * and desktops.
 *
 * Uses lazy motion components so framer-motion loads on demand instead of
 * blocking the initial bundle.
 */
export function Modal({ open, onClose, title, eyebrow, children, footer, size = 'md' }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const isDesktop = useMediaQuery('(min-width: 640px)');
  useDialogBehaviour(open, onClose, panelRef);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <LazyAnimatePresence>
      {open && (
        <LazyMotionTag
          as="div"
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="modal-backdrop absolute inset-0" onClick={onClose} aria-hidden="true" />
          <LazyMotionTag
            ref={panelRef}
            as="div"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={isDesktop ? { opacity: 0, y: 18, scale: 0.97 } : { y: '100%' }}
            animate={isDesktop ? { opacity: 1, y: 0, scale: 1 } : { y: 0 }}
            exit={isDesktop ? { opacity: 0, y: 12, scale: 0.98 } : { y: '100%' }}
            transition={{ duration: isDesktop ? 0.28 : 0.38, ease: EASE }}
            className={`relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[1.6rem] border border-white/70 bg-cream-light shadow-[0_-24px_70px_-20px_rgba(0,0,0,0.7)] sm:max-h-[90svh] sm:rounded-[1.8rem] sm:shadow-[0_50px_100px_-30px_rgba(0,0,0,0.75)] ${sizes[size] || sizes.md}`}
          >
            <div className="relative shrink-0 overflow-hidden border-b border-forest/10 bg-gradient-to-b from-cream/70 to-cream-light px-5 pb-3.5 pt-2.5 sm:px-7 sm:pb-5 sm:pt-5">
              <div className="ambient-gold pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
              <div className="sheet-handle mx-auto mb-3 sm:hidden" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {eyebrow && <p className="eyebrow !text-[0.62rem]">{eyebrow}</p>}
                  <h2
                    id={titleId}
                    className="mt-1 text-balance font-display text-[1.5rem] font-semibold leading-[1.05] text-forest sm:mt-1.5 sm:text-3xl"
                  >
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="icon-btn -mr-1 -mt-1 shrink-0 sm:mr-0 sm:mt-0"
                  aria-label="Close dialog"
                  data-autofocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="scroll-contain scroll-thin flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
              {children}
            </div>
            {footer && (
              <div className="safe-bottom-gap shrink-0 border-t border-gold/25 bg-cream-light/95 px-5 pt-3.5 backdrop-blur-md sm:px-7 sm:py-4">
                {footer}
              </div>
            )}
          </LazyMotionTag>
        </LazyMotionTag>
      )}
    </LazyAnimatePresence>,
    document.body,
  );
}

import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { LazyMotionTag } from './LazyMotionTag';
import { LazyAnimatePresence } from './LazyAnimatePresence';
import { X } from 'lucide-react';
import { useDialogBehaviour } from '../../hooks/useDialogBehaviour';

const EASE = [0.22, 1, 0.36, 1];

export function Drawer({ open, onClose, title, eyebrow, children, footer, side = 'right', widthClass = 'max-w-md' }) {
  const panelRef = useRef(null);
  const titleId = useId();
  useDialogBehaviour(open, onClose, panelRef);

  if (typeof document === 'undefined') return null;

  const offscreen = side === 'right' ? '100%' : '-100%';

  return createPortal(
    <LazyAnimatePresence>
      {open && (
        <LazyMotionTag
          as="div"
          className="fixed inset-0 z-[95]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="modal-backdrop absolute inset-0" onClick={onClose} aria-hidden="true" />
          <LazyMotionTag
            ref={panelRef}
            as="aside"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ duration: 0.38, ease: EASE }}
            className={`absolute top-0 flex h-[100dvh] w-[92vw] flex-col border-forest/10 bg-cream-light shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.75)] ${widthClass} ${
              side === 'right' ? 'right-0 rounded-l-[1.5rem] sm:rounded-l-[1.75rem]' : 'left-0 rounded-r-[1.5rem] sm:rounded-r-[1.75rem]'
            }`}
          >
            <div className="relative shrink-0 overflow-hidden border-b border-forest/10 bg-gradient-to-b from-cream/70 to-cream-light">
              <div className="ambient-gold pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full opacity-70 blur-2xl" aria-hidden="true" />
              <div className="pt-safe relative flex items-start justify-between gap-4 px-5 pb-4 sm:px-6">
                <div className="min-w-0">
                  {eyebrow && <p className="eyebrow !text-[0.62rem]">{eyebrow}</p>}
                  <h2 id={titleId} className="mt-1.5 text-balance text-[1.7rem] leading-none text-forest sm:text-[1.8rem]">
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="icon-btn -mr-1 shrink-0"
                  aria-label="Close panel"
                  data-autofocus
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="scroll-contain scroll-thin flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>
            {footer && (
              <div className="scroll-contain scroll-thin safe-bottom-gap max-h-[62dvh] shrink-0 overflow-y-auto border-t border-gold/25 bg-cream-light/95 px-5 pt-4 backdrop-blur-md sm:px-6">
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

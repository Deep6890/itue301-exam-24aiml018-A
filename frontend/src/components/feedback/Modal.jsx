import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { IconButton } from '../controls/IconButton.jsx';

const SIZE_CLASS = {
  sm: 'ui-modal-sm',
  md: 'ui-modal-md',
  lg: 'ui-modal-lg',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Accessible Modal dialog supporting Escape key close, backdrop dismiss,
 * initial focus, focus trap, and focus restoration.
 *
 * @param {Object} props
 * @param {boolean} props.open
 * @param {() => void} props.onClose
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {React.ReactNode} [props.children]
 * @param {React.ReactNode} [props.footer]
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.closeOnBackdrop=true]
 * @param {string} [props.closeLabel='Close dialog']
 * @param {string} [props.className='']
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  closeLabel = 'Close dialog',
  className = '',
}) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;

    const dialogNode = dialogRef.current;
    if (dialogNode) {
      const focusables = dialogNode.querySelectorAll(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        dialogNode.focus();
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key === 'Tab' && dialogNode) {
        const focusables = Array.from(dialogNode.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleBackdropClick = (event) => {
    if (closeOnBackdrop && event.target === event.currentTarget) {
      onClose?.();
    }
  };

  return (
    <div
      className="ui-modal-backdrop anim-fade-in"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={`ui-modal anim-float-in ${SIZE_CLASS[size] ?? SIZE_CLASS.md} ${className}`.trim()}
      >
        {(title || description || onClose) && (
          <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[var(--color-border)]">
            <div className="flex flex-col gap-0.5 min-w-0">
              {title && (
                <h2 id={titleId} className="m-0 ui-title">
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} className="m-0 ui-caption">
                  {description}
                </p>
              )}
            </div>
            {onClose && (
              <IconButton
                icon={X}
                size="sm"
                ariaLabel={closeLabel}
                onClick={onClose}
              />
            )}
          </div>
        )}

        <div className="p-4 overflow-y-auto panel-scroll">{children}</div>

        {footer && (
          <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-[var(--color-border)] bg-[var(--color-surface-subtle)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;

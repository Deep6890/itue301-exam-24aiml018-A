import React from 'react';
import { AlertCircle, RotateCw } from 'lucide-react';
import { Button } from '../controls/Button.jsx';

/**
 * Reusable ErrorMessage displaying an error message and optional retry callback.
 *
 * @param {Object} props
 * @param {string} props.message
 * @param {string} [props.title]
 * @param {() => void} [props.onRetry]
 * @param {string} [props.retryLabel='Retry']
 * @param {string} [props.className='']
 */
export function ErrorMessage({
  message,
  title,
  onRetry,
  retryLabel = 'Retry',
  className = '',
}) {
  if (!message) return null;

  return (
    <div role="alert" className={`ui-error-box ${className}`.trim()}>
      <div className="flex items-start gap-2 min-w-0">
        <AlertCircle
          className="ui-icon ui-icon-sm mt-0.5 text-[var(--color-danger-text)]"
          aria-hidden="true"
        />
        <div className="flex flex-col gap-0.5 min-w-0">
          {title && (
            <span className="text-[13px] font-semibold text-[var(--color-danger-text)]">
              {title}
            </span>
          )}
          <span className="text-[12px] text-[var(--color-danger-text)] break-words">
            {message}
          </span>
        </div>
      </div>
      {onRetry && (
        <Button
          variant="secondary"
          size="sm"
          leadingIcon={RotateCw}
          onClick={onRetry}
          className="shrink-0"
        >
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;

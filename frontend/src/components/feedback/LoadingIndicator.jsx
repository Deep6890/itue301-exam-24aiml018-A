import React from 'react';
import { Loader2 } from 'lucide-react';

const ICON_SIZE_CLASS = {
  sm: 'ui-icon-sm',
  md: '',
  lg: 'ui-icon-lg',
};

/**
 * Reusable loading spinner with optional accessible label.
 *
 * @param {Object} props
 * @param {string} [props.label]
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.inline=false]
 * @param {string} [props.className='']
 */
export function LoadingIndicator({
  label,
  size = 'md',
  inline = false,
  className = '',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label || 'Loading'}
      className={`${inline ? 'inline-flex' : 'flex'} items-center gap-2 text-[var(--color-text-secondary)] ${className}`.trim()}
    >
      <Loader2
        className={`ui-icon ${ICON_SIZE_CLASS[size] ?? ''} anim-spin text-[var(--color-text-primary)]`.trim()}
        aria-hidden="true"
      />
      {label && <span className="ui-caption">{label}</span>}
    </div>
  );
}

export default LoadingIndicator;

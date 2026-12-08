import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { IconButton } from '../controls/IconButton.jsx';

const VARIANT_CONFIG = {
  info: {
    className: 'ui-toast-info',
    icon: Info,
  },
  success: {
    className: 'ui-toast-success',
    icon: CheckCircle2,
  },
  danger: {
    className: 'ui-toast-danger',
    icon: AlertCircle,
  },
};

/**
 * Reusable non-blocking toast notification.
 *
 * @param {Object} props
 * @param {string} props.message
 * @param {'info'|'success'|'danger'} [props.variant='info']
 * @param {() => void} [props.onDismiss]
 * @param {string} [props.className='']
 */
export function Toast({
  message,
  variant = 'info',
  onDismiss,
  className = '',
}) {
  if (!message) return null;

  const config = VARIANT_CONFIG[variant] ?? VARIANT_CONFIG.info;
  const Icon = config.icon;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`ui-toast ${config.className} anim-float-in ${className}`.trim()}
    >
      <div className="flex items-center gap-2 min-w-0">
        <Icon className="ui-icon ui-icon-sm shrink-0 text-current" aria-hidden="true" />
        <span className="text-[12px] font-medium break-words">{message}</span>
      </div>
      {onDismiss && (
        <IconButton
          icon={X}
          size="sm"
          ariaLabel="Dismiss notification"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}

export default Toast;

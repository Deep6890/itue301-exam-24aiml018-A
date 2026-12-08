import React from 'react';
import { Button } from '../controls/Button.jsx';

/**
 * Reusable EmptyState displaying a supplied title, description, optional icon, and action.
 *
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {React.ReactNode|React.ComponentType} [props.icon]
 * @param {string} [props.actionLabel]
 * @param {() => void} [props.onAction]
 * @param {React.ReactNode} [props.action]
 * @param {string} [props.className='']
 */
export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
  action,
  className = '',
}) {
  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className="ui-icon ui-icon-lg" aria-hidden="true" />;
  };

  return (
    <div className={`ui-empty-state ${className}`.trim()}>
      {icon && (
        <div className="flex items-center justify-center w-9 h-9 rounded-[var(--radius-control)] bg-[var(--color-surface-main)] border border-[var(--color-border)]">
          {renderIcon()}
        </div>
      )}
      {title && (
        <h3 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
          {title}
        </h3>
      )}
      {description && (
        <p className="m-0 max-w-sm ui-caption">{description}</p>
      )}
      {action ? (
        <div className="mt-1">{action}</div>
      ) : actionLabel && onAction ? (
        <div className="mt-1">
          <Button variant="secondary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default EmptyState;

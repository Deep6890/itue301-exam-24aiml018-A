import React from 'react';

const VARIANT_CLASS = {
  neutral: '',
  success: 'ui-badge-success',
  warning: 'ui-badge-warning',
  danger: 'ui-badge-danger',
  info: 'ui-badge-info',
};

const SIZE_CLASS = {
  sm: 'ui-badge-sm',
  md: '',
};

/**
 * Reusable semantic Badge for status and category representation.
 *
 * @param {Object} props
 * @param {string} [props.label]
 * @param {'neutral'|'success'|'warning'|'danger'|'info'} [props.variant='neutral']
 * @param {'sm'|'md'} [props.size='md']
 * @param {React.ReactNode|React.ComponentType} [props.icon]
 * @param {React.ReactNode} [props.children]
 * @param {string} [props.className='']
 */
export function Badge({
  label,
  variant = 'neutral',
  size = 'md',
  icon,
  children,
  className = '',
}) {
  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className="w-3 h-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  };

  return (
    <span
      className={`ui-badge ${VARIANT_CLASS[variant] ?? ''} ${SIZE_CLASS[size] ?? ''} ${className}`.trim()}
    >
      {renderIcon()}
      {children ?? label}
    </span>
  );
}

export default Badge;

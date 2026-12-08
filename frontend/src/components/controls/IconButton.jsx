import React from 'react';

const ICON_SIZE_CLASS = {
  sm: 'ui-icon-sm',
  md: '',
  lg: 'ui-icon-lg',
};

const BUTTON_SIZE_STYLE = {
  sm: 'w-7 h-7',
  md: '',
  lg: 'w-9 h-9',
};

const VARIANT_CLASS = {
  ghost: '',
  secondary: 'bg-[var(--color-surface-main)] border-[var(--color-border)]',
  subtle: 'bg-[var(--color-surface-subtle)] border-[var(--color-border)]',
};

/**
 * Accessible icon-only button for compact toolbars and action triggers.
 *
 * @param {Object} props
 * @param {React.ReactNode|React.ComponentType} props.icon
 * @param {(event: React.MouseEvent<HTMLButtonElement>) => void} [props.onClick]
 * @param {boolean} [props.disabled=false]
 * @param {string} props.ariaLabel
 * @param {boolean} [props.active=false]
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {'ghost'|'secondary'|'subtle'} [props.variant='ghost']
 * @param {string} [props.title]
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {string} [props.className='']
 */
export function IconButton({
  icon,
  onClick,
  disabled = false,
  ariaLabel,
  active = false,
  size = 'md',
  variant = 'ghost',
  title,
  type = 'button',
  className = '',
  ...rest
}) {
  const iconClass = `ui-icon ${ICON_SIZE_CLASS[size] ?? ''}`.trim();

  const renderIcon = () => {
    if (!icon) return null;
    if (React.isValidElement(icon)) return icon;
    const IconComponent = icon;
    return <IconComponent className={iconClass} aria-hidden="true" />;
  };

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={active || undefined}
      data-active={active ? 'true' : undefined}
      title={title ?? ariaLabel}
      onClick={handleClick}
      className={`ui-icon-btn ${VARIANT_CLASS[variant] ?? ''} ${BUTTON_SIZE_STYLE[size] ?? ''} ${className}`.trim()}
      {...rest}
    >
      {renderIcon()}
    </button>
  );
}

export default IconButton;

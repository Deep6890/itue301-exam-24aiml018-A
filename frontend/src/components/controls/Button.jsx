import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANT_CLASSES = {
  primary: 'ui-btn-primary',
  secondary: '',
  subtle: 'ui-btn-subtle',
  ghost: 'ui-btn-ghost',
  danger: 'ui-btn-danger',
};

const SIZE_CLASSES = {
  sm: 'ui-btn-sm',
  md: '',
  lg: 'ui-btn-lg',
};

/**
 * Renders a decorative or leading/trailing icon element consistently.
 * @param {React.ReactNode | React.ComponentType} icon
 */
function renderIcon(icon) {
  if (!icon) return null;
  if (React.isValidElement(icon)) return icon;
  const IconComponent = icon;
  return <IconComponent className="ui-icon ui-icon-sm" aria-hidden="true" />;
}

/**
 * Reusable Button component supporting semantic variants, loading, and disabled states.
 *
 * @param {Object} props
 * @param {'primary'|'secondary'|'subtle'|'ghost'|'danger'} [props.variant='secondary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {React.ReactNode|React.ComponentType} [props.leadingIcon]
 * @param {React.ReactNode|React.ComponentType} [props.trailingIcon]
 * @param {(event: React.MouseEvent<HTMLButtonElement>) => void} [props.onClick]
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {string} [props.ariaLabel]
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  onClick,
  type = 'button',
  ariaLabel,
  className = '',
  children,
  ...rest
}) {
  const isDisabled = disabled || loading;
  const variantClass = VARIANT_CLASSES[variant] ?? '';
  const sizeClass = SIZE_CLASSES[size] ?? '';

  const handleClick = (event) => {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`ui-btn ${variantClass} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {loading ? (
        <Loader2 className="ui-icon ui-icon-sm anim-spin" aria-hidden="true" />
      ) : (
        renderIcon(leadingIcon)
      )}
      {children}
      {!loading && renderIcon(trailingIcon)}
    </button>
  );
}

export default Button;

import React from 'react';

const PADDING_CLASS = {
  none: '',
  sm: 'p-2',
  md: 'p-3',
  lg: 'p-4',
};

/**
 * Generic reusable surface container supporting composition and optional interactive state.
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children]
 * @param {'none'|'sm'|'md'|'lg'} [props.padding='md']
 * @param {boolean} [props.interactive=false]
 * @param {boolean} [props.selected=false]
 * @param {(event: React.SyntheticEvent) => void} [props.onClick]
 * @param {React.ElementType} [props.as='div']
 * @param {string} [props.className='']
 */
export function Card({
  children,
  padding = 'md',
  interactive = false,
  selected = false,
  onClick,
  as: Component = 'div',
  className = '',
  ...rest
}) {
  const isClickable = interactive || typeof onClick === 'function';

  const handleKeyDown = (event) => {
    if (!isClickable || Component === 'button') return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick?.(event);
    }
  };

  return (
    <Component
      role={isClickable && Component !== 'button' ? 'button' : undefined}
      tabIndex={isClickable && Component !== 'button' ? 0 : undefined}
      aria-pressed={isClickable ? selected : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={[
        'ui-card',
        PADDING_CLASS[padding] ?? PADDING_CLASS.md,
        isClickable ? 'ui-card-interactive' : '',
        selected ? 'ui-card-selected' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Card;

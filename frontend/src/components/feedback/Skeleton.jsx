import React from 'react';

const VARIANT_DEFAULTS = {
  text: { width: '100%', height: '12px', radius: '6px' },
  rect: { width: '100%', height: '40px', radius: 'var(--radius-control)' },
  circle: { width: '36px', height: '36px', radius: 'var(--radius-pill)' },
};

/**
 * Reusable Skeleton loading placeholder with configurable shape and dimensions.
 *
 * @param {Object} props
 * @param {'text'|'rect'|'circle'} [props.variant='rect']
 * @param {string|number} [props.width]
 * @param {string|number} [props.height]
 * @param {string} [props.radius]
 * @param {string} [props.className='']
 */
export function Skeleton({
  variant = 'rect',
  width,
  height,
  radius,
  className = '',
}) {
  const defaults = VARIANT_DEFAULTS[variant] ?? VARIANT_DEFAULTS.rect;

  return (
    <div
      aria-hidden="true"
      style={{
        width: width ?? defaults.width,
        height: height ?? defaults.height,
        borderRadius: radius ?? defaults.radius,
      }}
      className={`anim-skeleton shrink-0 ${className}`.trim()}
    />
  );
}

export default Skeleton;

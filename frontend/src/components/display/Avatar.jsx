import React, { useEffect, useState } from 'react';
import { User } from 'lucide-react';

const SIZE_CLASS = {
  sm: 'ui-avatar-sm',
  md: 'ui-avatar-md',
  lg: 'ui-avatar-lg',
};

const ICON_SIZE_CLASS = {
  sm: 'ui-icon-sm',
  md: '',
  lg: 'ui-icon-lg',
};

/**
 * Derives up to two uppercase initials from a fallback name/label.
 * @param {string} [text]
 * @returns {string}
 */
function getInitials(text) {
  if (!text || typeof text !== 'string') return '';
  const parts = text.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Avatar component with image error fallback to initials or Lucide User icon.
 *
 * @param {Object} props
 * @param {string} [props.src]
 * @param {string} [props.alt='']
 * @param {string} [props.fallbackText]
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {string} [props.className='']
 */
export function Avatar({
  src,
  alt = '',
  fallbackText,
  size = 'md',
  className = '',
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src) && !hasError;
  const initials = getInitials(fallbackText || alt);

  return (
    <span
      role="img"
      aria-label={alt || fallbackText || 'Avatar'}
      className={`ui-avatar ${SIZE_CLASS[size] ?? SIZE_CLASS.md} ${className}`.trim()}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || fallbackText || ''}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      ) : initials ? (
        <span aria-hidden="true">{initials}</span>
      ) : (
        <User className={`ui-icon ${ICON_SIZE_CLASS[size] ?? ''}`.trim()} aria-hidden="true" />
      )}
    </span>
  );
}

export default Avatar;

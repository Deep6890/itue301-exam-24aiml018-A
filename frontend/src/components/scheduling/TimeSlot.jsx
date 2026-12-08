import React from 'react';

/**
 * Single selectable time slot primitive. Does not assume availability internally.
 * When disabled and onUnavailableClick is provided, remains accessible via aria-disabled
 * so clicking communicates why the slot cannot be selected without selecting it.
 *
 * @param {Object} props
 * @param {string} props.time
 * @param {string} [props.label]
 * @param {string} [props.supportingText]
 * @param {boolean} [props.selected=false]
 * @param {boolean} [props.disabled=false]
 * @param {(time: string) => void} [props.onSelect]
 * @param {(time: string, reason?: string) => void} [props.onUnavailableClick]
 * @param {string} [props.ariaLabel]
 * @param {string} [props.className='']
 */
export function TimeSlot({
  time,
  label,
  supportingText,
  selected = false,
  disabled = false,
  onSelect,
  onUnavailableClick,
  ariaLabel,
  className = '',
}) {
  const displayLabel = label ?? time;

  const handleClick = () => {
    if (disabled) {
      onUnavailableClick?.(time, supportingText);
      return;
    }
    onSelect?.(time);
  };

  return (
    <button
      type="button"
      disabled={disabled && !onUnavailableClick}
      aria-disabled={disabled || undefined}
      aria-pressed={disabled ? undefined : selected}
      aria-label={
        ariaLabel ??
        (disabled && supportingText ? `${displayLabel} (${supportingText})` : displayLabel)
      }
      data-selected={selected && !disabled ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      onClick={handleClick}
      className={`ui-timeslot ${className}`.trim()}
    >
      <span>{displayLabel}</span>
      {supportingText && (
        <span
          className={`text-[11px] font-normal ${
            selected && !disabled
              ? 'text-[var(--color-surface-main)] opacity-80'
              : 'text-[var(--color-text-secondary)]'
          }`.trim()}
        >
          {supportingText}
        </span>
      )}
    </button>
  );
}

export default TimeSlot;

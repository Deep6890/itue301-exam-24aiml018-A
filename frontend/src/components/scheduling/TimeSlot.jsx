import React from 'react';

/**
 * Single selectable time slot primitive. Does not assume availability internally.
 *
 * @param {Object} props
 * @param {string} props.time
 * @param {string} [props.label]
 * @param {string} [props.supportingText]
 * @param {boolean} [props.selected=false]
 * @param {boolean} [props.disabled=false]
 * @param {(time: string) => void} [props.onSelect]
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
  ariaLabel,
  className = '',
}) {
  const displayLabel = label ?? time;

  const handleClick = () => {
    if (disabled) return;
    onSelect?.(time);
  };

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      aria-label={ariaLabel ?? displayLabel}
      data-selected={selected ? 'true' : undefined}
      onClick={handleClick}
      className={`ui-timeslot ${className}`.trim()}
    >
      <span>{displayLabel}</span>
      {supportingText && (
        <span
          className={`text-[11px] font-normal ${
            selected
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

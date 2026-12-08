import React, { useId } from 'react';
import { TimeSlot } from './TimeSlot.jsx';

/**
 * Renders a controlled single-select collection of TimeSlot primitives.
 *
 * @param {Object} props
 * @param {Array<string|{ time: string, label?: string, disabled?: boolean, supportingText?: string }>} [props.slots=[]]
 * @param {string|null|undefined} props.selectedTime
 * @param {(time: string, slot: Object) => void} [props.onChange]
 * @param {string} [props.label]
 * @param {string} [props.emptyText]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error]
 * @param {string} [props.className='']
 */
export function TimeSlotGroup({
  slots = [],
  selectedTime,
  onChange,
  onUnavailableSelect,
  label,
  emptyText,
  disabled = false,
  error,
  className = '',
}) {
  const generatedId = useId();
  const labelId = `${generatedId}-label`;
  const errorId = `${generatedId}-error`;

  const normalizedSlots = slots.map((slot) =>
    typeof slot === 'string' ? { time: slot } : slot
  );

  return (
    <div className={`ui-field ${className}`.trim()}>
      {label && (
        <span id={labelId} className="ui-field-label">
          {label}
        </span>
      )}
      {normalizedSlots.length === 0 ? (
        emptyText ? (
          <p className="ui-caption">{emptyText}</p>
        ) : null
      ) : (
        <div
          role="group"
          aria-labelledby={label ? labelId : undefined}
          aria-describedby={error ? errorId : undefined}
          className="ui-timeslot-grid"
        >
          {normalizedSlots.map((slot) => (
            <TimeSlot
              key={slot.time}
              time={slot.time}
              label={slot.label}
              supportingText={slot.supportingText}
              selected={selectedTime === slot.time}
              disabled={disabled || Boolean(slot.disabled)}
              onSelect={(time) => onChange?.(time, slot)}
              onUnavailableClick={onUnavailableSelect}
            />
          ))}
        </div>
      )}
      {error && (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default TimeSlotGroup;

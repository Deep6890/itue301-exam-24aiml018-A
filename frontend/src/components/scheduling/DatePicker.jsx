import React, { useEffect, useId, useRef, useState } from 'react';
import { Calendar as CalendarIcon, X } from 'lucide-react';
import { defaultCalendarHelper } from '../../classes/CalendarHelper.js';
import { IconButton } from '../controls/IconButton.jsx';
import { Calendar } from './Calendar.jsx';

/**
 * Controlled DatePicker combining a compact trigger input and popover Calendar.
 *
 * @param {Object} props
 * @param {Date|string|null} [props.value=null]
 * @param {(date: Date|null, dateKey: string) => void} [props.onChange]
 * @param {Date|string|null} [props.minDate=null]
 * @param {Date|string|null} [props.maxDate=null]
 * @param {Iterable<Date|string>|((date: Date) => boolean)|null} [props.disabledDates=null]
 * @param {Iterable<Date|string>|null} [props.availableDates=null]
 * @param {boolean} [props.disablePastDates=false]
 * @param {string} [props.label]
 * @param {string} [props.placeholder='Select date']
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.required=false]
 * @param {boolean} [props.clearable=false]
 * @param {string} [props.error]
 * @param {string} [props.id]
 * @param {string} [props.className='']
 */
export function DatePicker({
  value = null,
  onChange,
  minDate = null,
  maxDate = null,
  disabledDates = null,
  availableDates = null,
  disablePastDates = false,
  label,
  placeholder = 'Select date',
  disabled = false,
  required = false,
  clearable = false,
  error,
  id,
  className = '',
}) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const errorId = `${triggerId}-error`;
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const displayValue = defaultCalendarHelper.formatDisplayDate(value);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleDateChange = (date, dateKey) => {
    if (disabled) return;
    onChange?.(date, dateKey);
    setIsOpen(false);
  };

  const handleClear = (event) => {
    event.stopPropagation();
    if (disabled) return;
    onChange?.(null, '');
  };

  return (
    <div ref={containerRef} className={`ui-field relative ${className}`.trim()}>
      {label && (
        <label htmlFor={triggerId} className="ui-field-label">
          <span>{label}</span>
          {required && (
            <span className="ui-field-required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative flex items-center">
        <button
          id={triggerId}
          type="button"
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errorId : undefined}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={`ui-select-trigger ${clearable && displayValue ? 'pr-9' : ''} ${
            error ? 'ui-input-error' : ''
          }`.trim()}
        >
          <span className="flex items-center gap-2 truncate">
            <CalendarIcon className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span
              className={
                displayValue
                  ? 'truncate text-[var(--color-text-primary)]'
                  : 'truncate text-[var(--color-text-secondary)]'
              }
            >
              {displayValue || placeholder}
            </span>
          </span>
        </button>

        {clearable && displayValue && !disabled && (
          <span className="ui-input-icon-right">
            <IconButton
              icon={X}
              size="sm"
              ariaLabel="Clear date"
              onClick={handleClear}
            />
          </span>
        )}

        {isOpen && (
          <div role="dialog" aria-label={label || placeholder} className="ui-popover-surface anim-float-in">
            <Calendar
              selectedDate={value}
              onDateChange={handleDateChange}
              minDate={minDate}
              maxDate={maxDate}
              disabledDates={disabledDates}
              availableDates={availableDates}
              disablePastDates={disablePastDates}
            />
          </div>
        )}
      </div>
      {error && (
        <span id={errorId} role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default DatePicker;

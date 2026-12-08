import React from 'react';
import { Card } from '../display/Card.jsx';
import { DatePicker } from '../scheduling/DatePicker.jsx';

/**
 * Reusable booking form section for appointment date selection.
 *
 * @param {Object} props
 * @param {string} [props.title='Appointment Date']
 * @param {Date|string|null} props.selectedDate
 * @param {(date: Date|null, dateKey: string) => void} props.onDateChange
 * @param {Date|string|null} [props.minDate]
 * @param {Date|string|null} [props.maxDate]
 * @param {boolean} [props.disablePastDates=true]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error]
 */
export function BookingDateSection({
  title = 'Appointment Date',
  selectedDate,
  onDateChange,
  minDate,
  maxDate,
  disablePastDates = true,
  disabled = false,
  error,
}) {
  return (
    <Card padding="lg" className="flex flex-col gap-3">
      <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
        {title}
      </h2>
      <DatePicker
        label="Date"
        value={selectedDate}
        onChange={onDateChange}
        minDate={minDate}
        maxDate={maxDate}
        disablePastDates={disablePastDates}
        disabled={disabled}
        required
        error={error}
      />
    </Card>
  );
}

export default BookingDateSection;

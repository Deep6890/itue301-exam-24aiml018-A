import React from 'react';
import { Calendar } from '../scheduling/Calendar.jsx';
import { Badge } from '../display/Badge.jsx';
import { formatDateDDMMYYYY } from '../../utils/appointmentUtils.js';

/**
 * Guided booking section featuring an inline interactive Calendar.
 */
export function BookingDateSection({
  title = 'Select Date',
  selectedDate,
  onDateChange,
  minDate,
  maxDate,
  disablePastDates = true,
  error,
}) {
  const formattedDate = selectedDate ? formatDateDDMMYYYY(selectedDate) : '';

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="ui-label">{title}</span>
        {formattedDate && (
          <Badge label={formattedDate} variant="neutral" size="sm" />
        )}
      </div>

      <Calendar
        selectedDate={selectedDate}
        onDateChange={onDateChange}
        minDate={minDate}
        maxDate={maxDate}
        disablePastDates={disablePastDates}
        fluid
        ariaLabel={title}
      />

      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--color-text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-text-primary)] inline-block" />
          <span>Selected</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full border border-[var(--color-icon-muted)] inline-block" />
          <span>Today</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-border)] inline-block" />
          <span>Past / Disabled</span>
        </span>
      </div>

      {error && (
        <span role="alert" className="ui-field-error">
          {error}
        </span>
      )}
    </div>
  );
}

export default BookingDateSection;

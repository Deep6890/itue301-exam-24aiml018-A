import React from 'react';
import { Badge } from '../display/Badge.jsx';
import { TimeSlotGroup } from '../scheduling/TimeSlotGroup.jsx';
import { LoadingIndicator } from '../feedback/LoadingIndicator.jsx';
import { ErrorMessage } from '../feedback/ErrorMessage.jsx';

/**
 * Guided booking section displaying doctor-specific and date-specific time-slot availability.
 */
export function BookingTimeSlotSection({
  title = 'Time Slot Availability',
  slots = [],
  selectedTime,
  onTimeChange,
  onUnavailableSelect,
  unavailableFeedback = '',
  loading = false,
  error = '',
  onRetry,
  statusSummary = null,
  disabled = false,
  fieldError,
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="ui-label">{title}</span>
        {statusSummary && (
          <Badge
            label={statusSummary.label}
            variant={statusSummary.variant ?? 'neutral'}
            size="sm"
          />
        )}
      </div>

      {loading ? (
        <div className="p-4 rounded-[var(--radius-floating)] neu-inset flex items-center justify-center min-h-[160px]">
          <LoadingIndicator label="Checking slot availability..." />
        </div>
      ) : error ? (
        <ErrorMessage message={error} onRetry={onRetry} />
      ) : (
        <div className="p-3 rounded-[var(--radius-floating)] bg-[var(--color-surface-subtle)] border border-[var(--color-border)]">
          <TimeSlotGroup
            slots={slots}
            selectedTime={selectedTime}
            onChange={onTimeChange}
            onUnavailableSelect={onUnavailableSelect}
            disabled={disabled}
            error={fieldError}
          />
        </div>
      )}

      {unavailableFeedback && (
        <span role="status" className="ui-caption text-[var(--color-warning-text)]">
          {unavailableFeedback}
        </span>
      )}
    </div>
  );
}

export default BookingTimeSlotSection;

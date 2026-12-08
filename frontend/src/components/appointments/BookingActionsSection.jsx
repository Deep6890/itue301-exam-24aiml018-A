import React from 'react';
import { CalendarCheck2 } from 'lucide-react';
import { Button } from '../controls/Button.jsx';
import { Card } from '../display/Card.jsx';
import { Badge } from '../display/Badge.jsx';
import { ErrorMessage } from '../feedback/ErrorMessage.jsx';

/**
 * Reusable booking form actions section displaying submit button, error message,
 * and confirmed appointment number feedback.
 *
 * @param {Object} props
 * @param {string} [props.submitLabel='Confirm Booking']
 * @param {boolean} [props.loading=false]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error='']
 * @param {string} [props.appointmentNo='']
 * @param {() => void} [props.onReset]
 */
export function BookingActionsSection({
  submitLabel = 'Confirm Booking',
  loading = false,
  disabled = false,
  error = '',
  appointmentNo = '',
  onReset,
}) {
  return (
    <div className="flex flex-col gap-3">
      {error && <ErrorMessage message={error} />}

      {appointmentNo && (
        <Card padding="md" className="flex items-center justify-between gap-3 bg-[var(--color-surface-subtle)]">
          <div className="flex items-center gap-2 min-w-0">
            <CalendarCheck2
              className="ui-icon ui-icon-sm text-[var(--color-success-text)]"
              aria-hidden="true"
            />
            <span className="ui-label">Appointment booked:</span>
          </div>
          <Badge label={appointmentNo} variant="success" />
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2">
        {onReset && (
          <Button
            type="button"
            variant="ghost"
            disabled={loading}
            onClick={onReset}
          >
            Reset
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          disabled={disabled}
        >
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}

export default BookingActionsSection;

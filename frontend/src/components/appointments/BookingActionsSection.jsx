import React from 'react';
import { ArrowRight, CalendarCheck2 } from 'lucide-react';
import { Button } from '../controls/Button.jsx';
import { Card } from '../display/Card.jsx';
import { Badge } from '../display/Badge.jsx';
import { ErrorMessage } from '../feedback/ErrorMessage.jsx';

/**
 * Reusable booking form actions section displaying submit button, error message,
 * and confirmed appointment state with navigation action.
 */
export function BookingActionsSection({
  submitLabel = 'Confirm Appointment',
  loading = false,
  disabled = false,
  error = '',
  confirmation = null,
  onViewAppointments,
  onReset,
}) {
  if (confirmation?.appointmentNo) {
    return (
      <Card padding="lg" className="neu-surface flex flex-col gap-3 anim-float-in">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarCheck2
              className="ui-icon text-[var(--color-success-text)]"
              aria-hidden="true"
            />
            <span className="text-[14px] font-semibold text-[var(--color-text-primary)]">
              Appointment Confirmed
            </span>
          </div>
          <Badge label={confirmation.appointmentNo} variant="success" />
        </div>

        <div className="flex flex-col gap-1 text-[12px] text-[var(--color-text-secondary)]">
          {confirmation.doctorName && (
            <span>
              Doctor:{' '}
              <strong className="text-[var(--color-text-primary)]">
                {confirmation.doctorName}
              </strong>
            </span>
          )}
          {(confirmation.date || confirmation.timeSlot) && (
            <span>
              Schedule:{' '}
              <strong className="text-[var(--color-text-primary)]">
                {[confirmation.date, confirmation.timeSlot].filter(Boolean).join(' at ')}
              </strong>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {onViewAppointments && (
            <Button
              type="button"
              variant="primary"
              size="sm"
              trailingIcon={ArrowRight}
              onClick={onViewAppointments}
            >
              My Appointments
            </Button>
          )}
          {onReset && (
            <Button type="button" variant="secondary" size="sm" onClick={onReset}>
              Book Another
            </Button>
          )}
        </div>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      {error && <ErrorMessage message={error} />}

      <div className="flex items-center gap-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={loading}
          disabled={disabled}
          className="flex-1"
        >
          {submitLabel}
        </Button>
        {onReset && (
          <Button
            type="button"
            variant="ghost"
            size="lg"
            disabled={loading}
            onClick={onReset}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}

export default BookingActionsSection;

import React from 'react';
import { Calendar, Clock, Stethoscope, Video, Building2 } from 'lucide-react';
import { Card } from '../display/Card.jsx';
import { Badge } from '../display/Badge.jsx';
import { Divider } from '../display/Divider.jsx';
import { formatCurrencyINR, formatDateDDMMYYYY } from '../../utils/appointmentUtils.js';

/**
 * Presentation-only booking summary panel displaying selected doctor, date, time,
 * visit type, base fee, and derived payable fee.
 */
export function BookingFeeSummary({
  title = 'Booking Summary',
  payableFee,
  consultationFee,
  doctorName,
  specialization,
  selectedDate,
  selectedTime,
  visitType,
  visitTypeLabel,
  supportingText,
}) {
  const displayValue =
    payableFee !== null && payableFee !== undefined
      ? formatCurrencyINR(payableFee)
      : '—';

  const formattedDate = selectedDate ? formatDateDDMMYYYY(selectedDate) : 'Not selected';
  const isVideo = visitType === 'video';

  return (
    <Card padding="lg" className="neu-surface flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
          {title}
        </h3>
        {visitTypeLabel && (
          <Badge
            label={visitTypeLabel}
            variant={isVideo ? 'info' : 'neutral'}
            size="sm"
            icon={isVideo ? Video : Building2}
          />
        )}
      </div>

      <Divider />

      <div className="flex flex-col gap-2.5 text-[12px]">
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <Stethoscope className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span>Doctor</span>
          </span>
          <div className="flex flex-col items-end text-right min-w-0">
            <span className="font-medium text-[var(--color-text-primary)] truncate">
              {doctorName || 'Not selected'}
            </span>
            {specialization && (
              <span className="ui-caption truncate">{specialization}</span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <Calendar className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span>Date</span>
          </span>
          <span className="font-medium text-[var(--color-text-primary)]">
            {formattedDate}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <Clock className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span>Time Slot</span>
          </span>
          <span className="font-medium text-[var(--color-text-primary)]">
            {selectedTime || 'Not selected'}
          </span>
        </div>

        {consultationFee !== null && consultationFee !== undefined && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--color-text-secondary)]">Consultation Fee</span>
            <span className="font-medium text-[var(--color-text-primary)]">
              {formatCurrencyINR(consultationFee)}
            </span>
          </div>
        )}
      </div>

      <Divider />

      <div className="p-3 rounded-[var(--radius-control)] neu-inset flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="ui-caption">Final Payable</span>
          {supportingText && (
            <span className="text-[11px] text-[var(--color-text-secondary)]">
              {supportingText}
            </span>
          )}
        </div>
        <span className="text-[18px] font-semibold tracking-tight text-[var(--color-text-primary)]">
          {displayValue}
        </span>
      </div>
    </Card>
  );
}

export default BookingFeeSummary;

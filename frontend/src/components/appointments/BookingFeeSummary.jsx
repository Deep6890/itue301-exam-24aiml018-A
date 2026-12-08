import React from 'react';
import { KpiCard } from '../display/KpiCard.jsx';
import { Card } from '../display/Card.jsx';
import { Divider } from '../display/Divider.jsx';
import { formatCurrencyINR } from '../../utils/appointmentUtils.js';

/**
 * Presentation-only booking fee summary section. Does not calculate fees internally.
 *
 * @param {Object} props
 * @param {string} [props.title='Payable Fee']
 * @param {number|null|undefined} props.payableFee
 * @param {number|null|undefined} [props.consultationFee]
 * @param {string} [props.doctorName]
 * @param {string} [props.visitTypeLabel]
 * @param {string} [props.supportingText]
 */
export function BookingFeeSummary({
  title = 'Payable Fee',
  payableFee,
  consultationFee,
  doctorName,
  visitTypeLabel,
  supportingText,
}) {
  const displayValue =
    payableFee !== null && payableFee !== undefined
      ? formatCurrencyINR(payableFee)
      : '—';

  return (
    <Card padding="lg" className="flex flex-col gap-3">
      <KpiCard
        label={title}
        value={displayValue}
        supportingText={supportingText}
      />
      {(doctorName || visitTypeLabel || consultationFee !== undefined) && (
        <>
          <Divider />
          <div className="flex flex-col gap-1.5 text-[12px] text-[var(--color-text-secondary)]">
            {doctorName && (
              <div className="flex items-center justify-between gap-2">
                <span>Doctor</span>
                <span className="font-medium text-[var(--color-text-primary)]">
                  {doctorName}
                </span>
              </div>
            )}
            {visitTypeLabel && (
              <div className="flex items-center justify-between gap-2">
                <span>Visit Type</span>
                <span className="font-medium text-[var(--color-text-primary)]">
                  {visitTypeLabel}
                </span>
              </div>
            )}
            {consultationFee !== null && consultationFee !== undefined && (
              <div className="flex items-center justify-between gap-2">
                <span>Base Fee</span>
                <span className="font-medium text-[var(--color-text-primary)]">
                  {formatCurrencyINR(consultationFee)}
                </span>
              </div>
            )}
          </div>
        </>
      )}
    </Card>
  );
}

export default BookingFeeSummary;

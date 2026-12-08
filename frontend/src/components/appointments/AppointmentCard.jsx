import React from 'react';
import { Calendar, Clock, Stethoscope, Video, XCircle } from 'lucide-react';
import { Card } from '../display/Card.jsx';
import { Badge } from '../display/Badge.jsx';
import { Divider } from '../display/Divider.jsx';
import { Button } from '../controls/Button.jsx';
import {
  formatCurrencyINR,
  formatDateDDMMYYYY,
  getStatusBadgeVariant,
} from '../../utils/appointmentUtils.js';

/**
 * Presentational AppointmentCard displaying all seven appointment attributes,
 * DD/MM/YYYY date formatting, status pill badge, conditional VIDEO badge, and
 * conditional Cancel button when status is 'booked'.
 *
 * @param {Object} props
 * @param {string} props.appointmentNo
 * @param {string} props.doctorName
 * @param {string|Date} props.date
 * @param {string} props.timeSlot
 * @param {'in-person'|'video'|string} props.visitType
 * @param {string} props.status
 * @param {number|string} props.fee
 * @param {(appointmentNo: string) => void} [props.onCancel]
 * @param {boolean} [props.cancelling=false]
 * @param {string} [props.className='']
 */
export function AppointmentCard({
  appointmentNo,
  doctorName,
  specialization,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
  cancelling = false,
  className = '',
}) {
  const normalizedVisitType = String(visitType ?? '').toLowerCase();
  const normalizedStatus = String(status ?? '').toLowerCase();
  const isVideo = normalizedVisitType === 'video';
  const isBooked = normalizedStatus === 'booked';
  const formattedDate = formatDateDDMMYYYY(date);
  const formattedFee = formatCurrencyINR(fee);

  return (
    <Card padding="lg" className={`flex flex-col gap-3 ${className}`.trim()}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="ui-chip font-mono text-[var(--color-text-primary)]">
            {appointmentNo}
          </span>
          {isVideo && (
            <Badge label="VIDEO" variant="info" size="sm" icon={Video} />
          )}
        </div>
        <Badge
          label={status}
          variant={getStatusBadgeVariant(status)}
          size="sm"
        />
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="flex items-center justify-center w-8 h-8 rounded-[var(--radius-control)] neu-inset shrink-0">
            <Stethoscope className="ui-icon ui-icon-sm text-[var(--color-text-primary)]" aria-hidden="true" />
          </span>
          <div className="flex flex-col min-w-0">
            <span className="text-[14px] font-semibold text-[var(--color-text-primary)] truncate">
              {doctorName}
            </span>
            {specialization && (
              <span className="ui-caption truncate">{specialization}</span>
            )}
          </div>
        </div>
        <span className="text-[14px] font-semibold text-[var(--color-text-primary)] shrink-0">
          {formattedFee || String(fee ?? '')}
        </span>
      </div>

      <Divider />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 text-[12px] text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span>{formattedDate}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="ui-icon ui-icon-sm" aria-hidden="true" />
            <span>{timeSlot}</span>
          </span>
          <span className="ui-chip">{visitType}</span>
        </div>

        {isBooked && onCancel && (
          <Button
            variant="danger"
            size="sm"
            loading={cancelling}
            leadingIcon={XCircle}
            onClick={() => onCancel(appointmentNo)}
          >
            Cancel
          </Button>
        )}
      </div>
    </Card>
  );
}

export default AppointmentCard;

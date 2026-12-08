import React from 'react';
import { Card } from '../display/Card.jsx';
import { TimeSlotGroup } from '../scheduling/TimeSlotGroup.jsx';

/**
 * Reusable booking form section for selecting an appointment time slot.
 *
 * @param {Object} props
 * @param {string} [props.title='Time Slot']
 * @param {Array<string|Object>} props.slots
 * @param {string|null|undefined} props.selectedTime
 * @param {(time: string, slot: Object) => void} props.onTimeChange
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error]
 */
export function BookingTimeSlotSection({
  title = 'Time Slot',
  slots,
  selectedTime,
  onTimeChange,
  disabled = false,
  error,
}) {
  return (
    <Card padding="lg" className="flex flex-col gap-3">
      <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
        {title}
      </h2>
      <TimeSlotGroup
        slots={slots}
        selectedTime={selectedTime}
        onChange={onTimeChange}
        disabled={disabled}
        error={error}
      />
    </Card>
  );
}

export default BookingTimeSlotSection;

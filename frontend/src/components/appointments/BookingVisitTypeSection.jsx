import React from 'react';
import { Card } from '../display/Card.jsx';
import { RadioGroup } from '../controls/RadioGroup.jsx';

/**
 * Reusable booking form section for visit type selection.
 *
 * @param {Object} props
 * @param {string} [props.title='Visit Type']
 * @param {Array<{ value: string, label: string, description?: string }>} props.options
 * @param {string|null|undefined} props.value
 * @param {(value: string, option: Object) => void} props.onChange
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.error]
 */
export function BookingVisitTypeSection({
  title = 'Visit Type',
  options,
  value,
  onChange,
  disabled = false,
  error,
}) {
  return (
    <Card padding="lg" className="flex flex-col gap-3">
      <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
        {title}
      </h2>
      <RadioGroup
        options={options}
        value={value}
        onChange={onChange}
        orientation="horizontal"
        disabled={disabled}
        required
        error={error}
      />
    </Card>
  );
}

export default BookingVisitTypeSection;

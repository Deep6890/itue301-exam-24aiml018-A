import React from 'react';
import { RadioGroup } from '../controls/RadioGroup.jsx';

/**
 * Guided booking section for visit type selection.
 */
export function BookingVisitTypeSection({
  stepNumber = '3',
  title = 'Visit Type',
  subtitle = 'Choose in-person clinic visit or discounted video consultation.',
  options,
  value,
  onChange,
  disabled = false,
  error,
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2.5">
        <span className="ui-step-badge">{stepNumber}</span>
        <div className="flex flex-col">
          <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
            {title}
          </h2>
          {subtitle && <span className="ui-caption">{subtitle}</span>}
        </div>
      </div>
      <RadioGroup
        options={options}
        value={value}
        onChange={onChange}
        orientation="horizontal"
        disabled={disabled}
        required
        error={error}
      />
    </section>
  );
}

export default BookingVisitTypeSection;

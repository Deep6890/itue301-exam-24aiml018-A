import React from 'react';
import { Card } from '../display/Card.jsx';
import { DoctorSelector } from './DoctorSelector.jsx';

/**
 * Reusable booking form section for selecting an available doctor.
 *
 * @param {Object} props
 * @param {string} [props.title='Select Doctor']
 * @param {Array<Object>} props.doctors
 * @param {string|null|undefined} props.selectedDoctorId
 * @param {(doctor: Object) => void} props.onSelect
 * @param {boolean} [props.loading=false]
 * @param {string} [props.error='']
 * @param {() => void} [props.onRetry]
 * @param {string} [props.fieldError='']
 * @param {string} [props.searchQuery]
 * @param {(value: string) => void} [props.onSearchChange]
 */
export function BookingDoctorSection({
  title = 'Select Doctor',
  doctors,
  selectedDoctorId,
  onSelect,
  loading = false,
  error = '',
  onRetry,
  fieldError = '',
  searchQuery,
  onSearchChange,
}) {
  return (
    <Card padding="lg" className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
          {title}
        </h2>
        {fieldError && (
          <span role="alert" className="ui-field-error">
            {fieldError}
          </span>
        )}
      </div>
      <DoctorSelector
        doctors={doctors}
        selectedDoctorId={selectedDoctorId}
        onSelect={onSelect}
        loading={loading}
        error={error}
        onRetry={onRetry}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
      />
    </Card>
  );
}

export default BookingDoctorSection;

import React from 'react';
import { DoctorSelector } from './DoctorSelector.jsx';

/**
 * Guided booking section for doctor discovery & selection.
 */
export function BookingDoctorSection({
  stepNumber = '1',
  title = 'Select Doctor',
  subtitle = 'Choose an available specialist for your consultation.',
  doctors,
  selectedDoctorId,
  onSelect,
  loading = false,
  error = '',
  onRetry,
  fieldError = '',
  searchQuery,
  onSearchChange,
  specialization,
  onSpecializationChange,
  specializationOptions,
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="ui-step-badge">{stepNumber}</span>
          <div className="flex flex-col">
            <h2 className="m-0 text-[14px] font-semibold text-[var(--color-text-primary)]">
              {title}
            </h2>
            {subtitle && <span className="ui-caption">{subtitle}</span>}
          </div>
        </div>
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
        specialization={specialization}
        onSpecializationChange={onSpecializationChange}
        specializationOptions={specializationOptions}
      />
    </section>
  );
}

export default BookingDoctorSection;

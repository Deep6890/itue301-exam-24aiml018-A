import React from 'react';
import { CheckCircle2, Stethoscope } from 'lucide-react';
import { Avatar } from '../display/Avatar.jsx';
import { Badge } from '../display/Badge.jsx';
import { Card } from '../display/Card.jsx';
import { SearchInput } from '../controls/SearchInput.jsx';
import { Select } from '../controls/Select.jsx';
import { Skeleton } from '../feedback/Skeleton.jsx';
import { EmptyState } from '../feedback/EmptyState.jsx';
import { ErrorMessage } from '../feedback/ErrorMessage.jsx';
import { formatCurrencyINR } from '../../utils/appointmentUtils.js';

/**
 * Reusable DoctorSelector displaying doctors supplied via props.
 * Supports search, specialization filtering, clear selection feedback,
 * and prevents selection of unavailable doctors.
 */
export function DoctorSelector({
  doctors = [],
  selectedDoctorId,
  onSelect,
  loading = false,
  error = '',
  onRetry,
  searchQuery,
  onSearchChange,
  specialization,
  onSpecializationChange,
  specializationOptions = [],
  emptyTitle = 'No doctors available',
  emptyDescription,
  className = '',
}) {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`.trim()}>
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="p-3 rounded-[var(--radius-floating)] border border-[var(--color-border)] flex items-center gap-3"
          >
            <Skeleton variant="circle" width="40px" height="40px" />
            <div className="flex-1 flex flex-col gap-2">
              <Skeleton variant="text" width="65%" height="13px" />
              <Skeleton variant="text" width="45%" height="11px" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} className={className} />;
  }

  const hasSearch = typeof onSearchChange === 'function';
  const hasSpecFilter =
    typeof onSpecializationChange === 'function' && specializationOptions.length > 0;

  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      {(hasSearch || hasSpecFilter) && (
        <div
          className={`grid grid-cols-1 ${
            hasSearch && hasSpecFilter ? 'sm:grid-cols-[1fr_200px]' : ''
          } gap-2.5`.trim()}
        >
          {hasSearch && (
            <SearchInput
              value={searchQuery ?? ''}
              onChange={onSearchChange}
              onClear={() => onSearchChange('')}
              placeholder="Search by doctor name or specialization..."
              ariaLabel="Search doctors"
            />
          )}
          {hasSpecFilter && (
            <Select
              value={specialization}
              onChange={onSpecializationChange}
              options={specializationOptions}
              placeholder="All specializations"
            />
          )}
        </div>
      )}

      {doctors.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          icon={Stethoscope}
        />
      ) : (
        <div
          role="listbox"
          aria-label="Doctors"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {doctors.map((doctor) => {
            const doctorId = doctor._id ?? doctor.id;
            const isAvailable =
              doctor.available !== undefined
                ? Boolean(doctor.available)
                : doctor.isAvailable !== undefined
                  ? Boolean(doctor.isAvailable)
                  : true;
            const isSelected = Boolean(selectedDoctorId && selectedDoctorId === doctorId);

            return (
              <Card
                key={doctorId}
                padding="md"
                interactive={isAvailable}
                selected={isSelected}
                aria-disabled={!isAvailable || undefined}
                onClick={isAvailable ? () => onSelect?.(doctor) : undefined}
                className={`flex items-start justify-between gap-3 ${
                  !isAvailable
                    ? 'opacity-60 cursor-not-allowed bg-[var(--color-bg-page)]'
                    : ''
                }`.trim()}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <Avatar fallbackText={doctor.name} size="md" />
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[13px] font-semibold text-[var(--color-text-primary)] truncate">
                        {doctor.name}
                      </span>
                      {isSelected && (
                        <CheckCircle2
                          className="ui-icon ui-icon-sm text-[var(--color-text-primary)] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span className="ui-caption truncate">{doctor.specialization}</span>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[12px] font-semibold text-[var(--color-text-primary)]">
                        {formatCurrencyINR(doctor.consultationFee)}
                      </span>
                      <span className="ui-caption">per visit</span>
                    </div>
                  </div>
                </div>
                <Badge
                  label={isAvailable ? 'Available' : 'Unavailable'}
                  variant={isAvailable ? 'success' : 'neutral'}
                  size="sm"
                />
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DoctorSelector;

import React from 'react';
import { Stethoscope } from 'lucide-react';
import { Avatar } from '../display/Avatar.jsx';
import { Badge } from '../display/Badge.jsx';
import { Card } from '../display/Card.jsx';
import { SearchInput } from '../controls/SearchInput.jsx';
import { LoadingIndicator } from '../feedback/LoadingIndicator.jsx';
import { EmptyState } from '../feedback/EmptyState.jsx';
import { ErrorMessage } from '../feedback/ErrorMessage.jsx';
import { formatCurrencyINR } from '../../utils/appointmentUtils.js';

/**
 * Reusable DoctorSelector displaying doctors supplied via props.
 * Prevents selection of unavailable doctors.
 *
 * @param {Object} props
 * @param {Array<{ _id?: string, id?: string, name: string, specialization: string, consultationFee: number, available?: boolean, isAvailable?: boolean }>} [props.doctors=[]]
 * @param {string|null|undefined} props.selectedDoctorId
 * @param {(doctor: Object) => void} props.onSelect
 * @param {boolean} [props.loading=false]
 * @param {string} [props.error='']
 * @param {() => void} [props.onRetry]
 * @param {string} [props.searchQuery]
 * @param {(value: string) => void} [props.onSearchChange]
 * @param {string} [props.emptyTitle='No doctors available']
 * @param {string} [props.emptyDescription]
 * @param {string} [props.className='']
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
  emptyTitle = 'No doctors available',
  emptyDescription,
  className = '',
}) {
  if (loading) {
    return (
      <div className={`py-4 ${className}`.trim()}>
        <LoadingIndicator label="Loading doctors..." />
      </div>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} className={className} />;
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      {typeof onSearchChange === 'function' && (
        <SearchInput
          value={searchQuery ?? ''}
          onChange={onSearchChange}
          onClear={() => onSearchChange('')}
          placeholder="Search doctor or specialization..."
          ariaLabel="Search doctors"
        />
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
          className="grid grid-cols-1 sm:grid-cols-2 gap-2"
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
                  !isAvailable ? 'opacity-55 cursor-not-allowed bg-[var(--color-surface-subtle)]' : ''
                }`.trim()}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Avatar fallbackText={doctor.name} size="md" />
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[13px] font-semibold text-[var(--color-text-primary)] truncate">
                      {doctor.name}
                    </span>
                    <span className="ui-caption truncate">{doctor.specialization}</span>
                    <span className="text-[12px] font-medium text-[var(--color-text-primary)] mt-1">
                      {formatCurrencyINR(doctor.consultationFee)}
                    </span>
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

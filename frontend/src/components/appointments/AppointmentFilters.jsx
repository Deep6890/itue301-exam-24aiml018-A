import React from 'react';
import { Select } from '../controls/Select.jsx';

/**
 * Controlled appointment filtering bar with Status and Visit Type selectors.
 *
 * @param {Object} props
 * @param {string} props.status
 * @param {(status: string) => void} props.onStatusChange
 * @param {Array<{ value: string, label: string }>} [props.statusOptions=[]]
 * @param {string} props.visitType
 * @param {(visitType: string) => void} props.onVisitTypeChange
 * @param {Array<{ value: string, label: string }>} [props.visitTypeOptions=[]]
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.className='']
 */
export function AppointmentFilters({
  status,
  onStatusChange,
  statusOptions = [],
  visitType,
  onVisitTypeChange,
  visitTypeOptions = [],
  disabled = false,
  className = '',
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`.trim()}>
      <Select
        label="Status"
        value={status}
        onChange={(value) => onStatusChange?.(value)}
        options={statusOptions}
        disabled={disabled}
      />
      <Select
        label="Visit Type"
        value={visitType}
        onChange={(value) => onVisitTypeChange?.(value)}
        options={visitTypeOptions}
        disabled={disabled}
      />
    </div>
  );
}

export default AppointmentFilters;

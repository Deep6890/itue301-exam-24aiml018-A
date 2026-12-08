import React from 'react';
import { RotateCcw } from 'lucide-react';
import { Select } from '../controls/Select.jsx';
import { SearchInput } from '../controls/SearchInput.jsx';
import { Button } from '../controls/Button.jsx';

/**
 * Controlled appointment filtering bar with Search, Status, Visit Type, and Clear Filters.
 */
export function AppointmentFilters({
  searchQuery = '',
  onSearchChange,
  status,
  onStatusChange,
  statusOptions = [],
  visitType,
  onVisitTypeChange,
  visitTypeOptions = [],
  onClearFilters,
  hasActiveFilters = false,
  disabled = false,
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_180px_180px] gap-3 items-end">
        {typeof onSearchChange === 'function' && (
          <div className="ui-field">
            <span className="ui-field-label">Search</span>
            <SearchInput
              value={searchQuery}
              onChange={onSearchChange}
              onClear={() => onSearchChange('')}
              placeholder="Appointment no. or doctor name..."
              ariaLabel="Search appointments"
              disabled={disabled}
            />
          </div>
        )}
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

      {hasActiveFilters && onClearFilters && (
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            leadingIcon={RotateCcw}
            disabled={disabled}
            onClick={onClearFilters}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}

export default AppointmentFilters;

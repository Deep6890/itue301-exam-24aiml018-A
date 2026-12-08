import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { defaultCalendarHelper } from '../../classes/CalendarHelper.js';
import { IconButton } from '../controls/IconButton.jsx';

const DEFAULT_WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

/**
 * Reusable Calendar primitive supporting month navigation, min/max constraints,
 * explicit disabled/available dates, and past-date disabling.
 *
 * @param {Object} props
 * @param {Date|string|null} [props.selectedDate=null]
 * @param {(date: Date, dateKey: string) => void} [props.onDateChange]
 * @param {Date|string|null} [props.minDate=null]
 * @param {Date|string|null} [props.maxDate=null]
 * @param {Iterable<Date|string>|((date: Date) => boolean)|null} [props.disabledDates=null]
 * @param {Iterable<Date|string>|null} [props.availableDates=null]
 * @param {boolean} [props.disablePastDates=false]
 * @param {Date|null} [props.month]
 * @param {(monthDate: Date) => void} [props.onMonthChange]
 * @param {string[]} [props.weekdayLabels]
 * @param {string} [props.ariaLabel='Calendar']
 * @param {string} [props.className='']
 */
export function Calendar({
  selectedDate = null,
  onDateChange,
  minDate = null,
  maxDate = null,
  disabledDates = null,
  availableDates = null,
  disablePastDates = false,
  month = null,
  onMonthChange,
  weekdayLabels = DEFAULT_WEEKDAYS,
  fluid = false,
  ariaLabel = 'Calendar',
  className = '',
}) {
  const initialRef =
    defaultCalendarHelper.normalizeDate(month) ??
    defaultCalendarHelper.normalizeDate(selectedDate) ??
    defaultCalendarHelper.normalizeDate(new Date());

  const [internalMonth, setInternalMonth] = useState(
    () => new Date(initialRef.getFullYear(), initialRef.getMonth(), 1)
  );

  const activeMonth = month
    ? defaultCalendarHelper.normalizeDate(month) ?? internalMonth
    : internalMonth;

  const viewYear = activeMonth.getFullYear();
  const viewMonth = activeMonth.getMonth();

  const today = useMemo(() => defaultCalendarHelper.normalizeDate(new Date()), []);

  const cells = useMemo(
    () => defaultCalendarHelper.getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const navigateMonth = (offset) => {
    const nextMonth = new Date(viewYear, viewMonth + offset, 1);
    if (!month) {
      setInternalMonth(nextMonth);
    }
    onMonthChange?.(nextMonth);
  };

  const handleSelectDate = (cell) => {
    const isDisabled = defaultCalendarHelper.isDateDisabled(cell.date, {
      minDate,
      maxDate,
      disabledDates,
      availableDates,
      disablePastDates,
    });
    if (isDisabled) return;

    if (!cell.isCurrentMonth && !month) {
      setInternalMonth(new Date(cell.date.getFullYear(), cell.date.getMonth(), 1));
    }
    onDateChange?.(cell.date, cell.key);
  };

  const monthTitle = defaultCalendarHelper.formatMonthYear(viewYear, viewMonth);

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`ui-calendar ${fluid ? 'ui-calendar-fluid' : ''} ${className}`.trim()}
    >
      <div className="ui-calendar-header">
        <IconButton
          icon={ChevronLeft}
          size="sm"
          ariaLabel="Previous month"
          onClick={() => navigateMonth(-1)}
        />
        <span className="ui-label" aria-live="polite">
          {monthTitle}
        </span>
        <IconButton
          icon={ChevronRight}
          size="sm"
          ariaLabel="Next month"
          onClick={() => navigateMonth(1)}
        />
      </div>

      <div className="ui-calendar-weekdays" role="row">
        {weekdayLabels.map((dayLabel) => (
          <span key={dayLabel} role="columnheader" className="ui-calendar-weekday">
            {dayLabel}
          </span>
        ))}
      </div>

      <div
        key={`${viewYear}-${viewMonth}`}
        role="grid"
        aria-label={monthTitle}
        className="ui-calendar-grid anim-fade-in"
      >
        {cells.map((cell) => {
          const isSelected = defaultCalendarHelper.isSameDay(cell.date, selectedDate);
          const isToday = defaultCalendarHelper.isSameDay(cell.date, today);
          const isDisabled = defaultCalendarHelper.isDateDisabled(cell.date, {
            minDate,
            maxDate,
            disabledDates,
            availableDates,
            disablePastDates,
          });

          return (
            <button
              key={cell.key}
              type="button"
              disabled={isDisabled}
              aria-label={defaultCalendarHelper.formatDisplayDate(cell.date)}
              aria-selected={isSelected}
              aria-current={isToday ? 'date' : undefined}
              data-selected={isSelected ? 'true' : undefined}
              data-today={isToday ? 'true' : undefined}
              data-outside={!cell.isCurrentMonth ? 'true' : undefined}
              onClick={() => handleSelectDate(cell)}
              className="ui-calendar-day"
            >
              {cell.dayNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Calendar;

/**
 * Encapsulates pure calendar grid calculation, local-safe date normalization,
 * and date constraint evaluation for Calendar and DatePicker components.
 */
export class CalendarHelper {
  /**
   * @param {string} [locale='en-US']
   */
  constructor(locale = 'en-US') {
    this.locale = locale;
  }

  /**
   * Normalizes a Date or YYYY-MM-DD string to local midnight.
   * @param {Date|string|null|undefined} input
   * @returns {Date|null}
   */
  normalizeDate(input) {
    if (!input) return null;

    if (input instanceof Date) {
      if (Number.isNaN(input.getTime())) return null;
      return new Date(input.getFullYear(), input.getMonth(), input.getDate());
    }

    if (typeof input === 'string') {
      const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(input.trim());
      if (isoMatch) {
        const year = Number(isoMatch[1]);
        const month = Number(isoMatch[2]) - 1;
        const day = Number(isoMatch[3]);
        const parsed = new Date(year, month, day);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
      }
      const fallback = new Date(input);
      if (Number.isNaN(fallback.getTime())) return null;
      return new Date(fallback.getFullYear(), fallback.getMonth(), fallback.getDate());
    }

    return null;
  }

  /**
   * Converts a Date or date-like value into a canonical YYYY-MM-DD key.
   * @param {Date|string|null|undefined} input
   * @returns {string}
   */
  toDateKey(input) {
    const date = this.normalizeDate(input);
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /**
   * Returns true if both inputs represent the same calendar day.
   * @param {Date|string|null|undefined} a
   * @param {Date|string|null|undefined} b
   * @returns {boolean}
   */
  isSameDay(a, b) {
    const keyA = this.toDateKey(a);
    const keyB = this.toDateKey(b);
    return Boolean(keyA && keyB && keyA === keyB);
  }

  /**
   * Returns true if the given date is strictly before today (local midnight).
   * @param {Date|string} input
   * @param {Date} [referenceDate]
   * @returns {boolean}
   */
  isPastDate(input, referenceDate = new Date()) {
    const target = this.normalizeDate(input);
    const today = this.normalizeDate(referenceDate);
    if (!target || !today) return false;
    return target.getTime() < today.getTime();
  }

  /**
   * Evaluates whether a date should be disabled given explicit constraints.
   * When availableDates is supplied, only dates included in it remain enabled.
   *
   * @param {Date} date
   * @param {Object} constraints
   * @returns {boolean}
   */
  isDateDisabled(date, constraints = {}) {
    const {
      minDate = null,
      maxDate = null,
      disabledDates = null,
      availableDates = null,
      disablePastDates = false,
    } = constraints;

    const target = this.normalizeDate(date);
    if (!target) return true;

    if (disablePastDates && this.isPastDate(target)) {
      return true;
    }

    const min = this.normalizeDate(minDate);
    if (min && target.getTime() < min.getTime()) {
      return true;
    }

    const max = this.normalizeDate(maxDate);
    if (max && target.getTime() > max.getTime()) {
      return true;
    }

    const targetKey = this.toDateKey(target);

    if (typeof disabledDates === 'function') {
      if (disabledDates(target)) return true;
    } else if (disabledDates) {
      const disabledSet = this.#toKeySet(disabledDates);
      if (disabledSet.has(targetKey)) return true;
    }

    if (availableDates !== null && availableDates !== undefined) {
      const availableSet = this.#toKeySet(availableDates);
      if (!availableSet.has(targetKey)) return true;
    }

    return false;
  }

  /**
   * Builds a 6-row (42-cell) calendar grid starting on Sunday for the given month.
   *
   * @param {number} year
   * @param {number} month Zero-indexed month (0-11)
   * @returns {Array<{ date: Date, key: string, dayNumber: number, isCurrentMonth: boolean }>}
   */
  getMonthGrid(year, month) {
    const firstOfMonth = new Date(year, month, 1);
    const startOffset = firstOfMonth.getDay();
    const gridStart = new Date(year, month, 1 - startOffset);

    const cells = [];
    for (let i = 0; i < 42; i += 1) {
      const cellDate = new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + i
      );
      cells.push({
        date: cellDate,
        key: this.toDateKey(cellDate),
        dayNumber: cellDate.getDate(),
        isCurrentMonth: cellDate.getMonth() === month && cellDate.getFullYear() === year,
      });
    }
    return cells;
  }

  /**
   * Formats a month & year heading label.
   * @param {number} year
   * @param {number} month Zero-indexed month
   * @returns {string}
   */
  formatMonthYear(year, month) {
    return new Intl.DateTimeFormat(this.locale, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month, 1));
  }

  /**
   * Formats a selected date for display in DatePicker.
   * @param {Date|string|null|undefined} input
   * @returns {string}
   */
  formatDisplayDate(input) {
    const date = this.normalizeDate(input);
    if (!date) return '';
    return new Intl.DateTimeFormat(this.locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  }

  /**
   * Converts an iterable of Date/string values into a Set of YYYY-MM-DD keys.
   * @param {Iterable<Date|string>} collection
   * @returns {Set<string>}
   */
  #toKeySet(collection) {
    const set = new Set();
    for (const item of collection) {
      const key = this.toDateKey(item);
      if (key) set.add(key);
    }
    return set;
  }
}

export const defaultCalendarHelper = new CalendarHelper();

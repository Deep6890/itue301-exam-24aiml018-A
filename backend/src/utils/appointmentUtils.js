const crypto = require('crypto');

const ALLOWED_TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const VISIT_TYPES = ['in-person', 'video'];

const APPOINTMENT_STATUSES = [
  'booked',
  'checked-in',
  'in-consultation',
  'completed',
  'cancelled',
];

const NEXT_STATUS_MAP = {
  booked: 'checked-in',
  'checked-in': 'in-consultation',
  'in-consultation': 'completed',
};

/**
 * Generates a unique human-readable appointment number (e.g., MS-20261208-A1B2C3).
 * @returns {string}
 */
function generateAppointmentNo() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MS-${y}${m}${d}-${suffix}`;
}

/**
 * Computes appointment fee on the server based on doctor's consultationFee and visitType.
 * - in-person: 100% of consultationFee
 * - video: 80% of consultationFee rounded to nearest rupee
 *
 * @param {number} consultationFee
 * @param {'in-person'|'video'} visitType
 * @returns {number}
 */
function calculateFee(consultationFee, visitType) {
  const baseFee = Number(consultationFee);
  if (visitType === 'video') {
    return Math.round(baseFee * 0.8);
  }
  return Math.round(baseFee);
}

/**
 * Normalizes a YYYY-MM-DD string or Date to UTC midnight for consistent MongoDB slot queries.
 * @param {string|Date} dateInput
 * @returns {Date|null}
 */
function normalizeAppointmentDate(dateInput) {
  if (!dateInput) return null;

  if (typeof dateInput === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateInput.trim());
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]) - 1;
      const day = Number(match[3]);
      const utcDate = new Date(Date.UTC(year, month, day));
      if (
        utcDate.getUTCFullYear() === year &&
        utcDate.getUTCMonth() === month &&
        utcDate.getUTCDate() === day
      ) {
        return utcDate;
      }
      return null;
    }
  }

  const parsed = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Date(
    Date.UTC(parsed.getUTCFullYear(), parsed.getUTCMonth(), parsed.getUTCDate())
  );
}

module.exports = {
  ALLOWED_TIME_SLOTS,
  VISIT_TYPES,
  APPOINTMENT_STATUSES,
  NEXT_STATUS_MAP,
  generateAppointmentNo,
  calculateFee,
  normalizeAppointmentDate,
};

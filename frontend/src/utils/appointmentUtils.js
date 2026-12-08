/**
 * Formats a Date or ISO/YYYY-MM-DD date string strictly as DD/MM/YYYY.
 * Extracts YYYY-MM-DD prefix first to avoid timezone-offset day shifts.
 *
 * @param {Date|string|null|undefined} dateInput
 * @returns {string}
 */
export function formatDateDDMMYYYY(dateInput) {
  if (!dateInput) return '';

  if (typeof dateInput === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateInput.trim());
    if (match) {
      return `${match[3]}/${match[2]}/${match[1]}`;
    }
  }

  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return '';

  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/**
 * Calculates the live payable fee for a doctor's consultation fee and visit type.
 * - in-person: 100% of consultationFee
 * - video: 80% of consultationFee, rounded to the nearest rupee
 *
 * @param {number|string|null|undefined} consultationFee
 * @param {'in-person'|'video'|string|null|undefined} visitType
 * @returns {number|null}
 */
export function calculatePayableFee(consultationFee, visitType) {
  const numericFee = Number(consultationFee);
  if (!Number.isFinite(numericFee) || numericFee < 0) return null;

  if (visitType === 'video') {
    return Math.round(numericFee * 0.8);
  }
  if (visitType === 'in-person') {
    return Math.round(numericFee);
  }
  return Math.round(numericFee);
}

/**
 * Formats a numeric rupee amount for display.
 *
 * @param {number|string|null|undefined} amount
 * @returns {string}
 */
export function formatCurrencyINR(amount) {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) return '';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numericAmount);
}

const STATUS_BADGE_MAP = {
  booked: 'info',
  'checked-in': 'warning',
  'in-consultation': 'info',
  completed: 'success',
  cancelled: 'danger',
};

/**
 * Maps an appointment status value to an atomic Badge semantic variant.
 *
 * @param {string|null|undefined} status
 * @returns {'neutral'|'success'|'warning'|'danger'|'info'}
 */
export function getStatusBadgeVariant(status) {
  if (!status) return 'neutral';
  return STATUS_BADGE_MAP[String(status).toLowerCase()] ?? 'neutral';
}

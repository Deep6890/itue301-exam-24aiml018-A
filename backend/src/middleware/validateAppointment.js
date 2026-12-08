const mongoose = require('mongoose');
const {
  ALLOWED_TIME_SLOTS,
  VISIT_TYPES,
  normalizeAppointmentDate,
} = require('../utils/appointmentUtils');

/**
 * Validates appointment creation payload before database operations.
 * Returns HTTP 400 for invalid doctor ObjectId, past/invalid date, timeSlot, or visitType.
 */
function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType = 'in-person' } = req.body ?? {};

  if (!doctorId || !mongoose.Types.ObjectId.isValid(doctorId)) {
    return res.status(400).json({
      success: false,
      message: 'Valid doctorId is required.',
    });
  }

  const normalizedDate = normalizeAppointmentDate(date);
  if (!normalizedDate) {
    return res.status(400).json({
      success: false,
      message: 'Valid appointment date is required.',
    });
  }

  const now = new Date();
  const todayUtc = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  );
  if (normalizedDate.getTime() < todayUtc.getTime()) {
    return res.status(400).json({
      success: false,
      message: 'Appointment date cannot be in the past.',
    });
  }

  if (!timeSlot || !ALLOWED_TIME_SLOTS.includes(timeSlot)) {
    return res.status(400).json({
      success: false,
      message: `Invalid timeSlot. Allowed slots: ${ALLOWED_TIME_SLOTS.join(', ')}.`,
    });
  }

  if (!VISIT_TYPES.includes(visitType)) {
    return res.status(400).json({
      success: false,
      message: `Invalid visitType. Allowed types: ${VISIT_TYPES.join(', ')}.`,
    });
  }

  return next();
}

module.exports = validateAppointment;

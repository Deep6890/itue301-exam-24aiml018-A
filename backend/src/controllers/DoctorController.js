const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const { cache, CACHE_KEYS } = require('../config/cache');
const { normalizeAppointmentDate } = require('../utils/appointmentUtils');

/**
 * Handles doctor listing with node-cache, slot availability lookup, and availability updates.
 */
class DoctorController {
  constructor() {
    this.getDoctors = this.getDoctors.bind(this);
    this.getDoctorAvailability = this.getDoctorAvailability.bind(this);
    this.toggleAvailability = this.toggleAvailability.bind(this);
  }

  /**
   * GET /api/v1/doctors
   */
  async getDoctors(_req, res, next) {
    try {
      const cachedDoctors = cache.get(CACHE_KEYS.DOCTORS_ALL);
      if (cachedDoctors) {
        res.set('X-Cache', 'HIT');
        return res.status(200).json({
          success: true,
          doctors: cachedDoctors,
        });
      }

      const doctors = await Doctor.find().sort({ name: 1 }).lean();
      cache.set(CACHE_KEYS.DOCTORS_ALL, doctors);

      res.set('X-Cache', 'MISS');
      return res.status(200).json({
        success: true,
        doctors,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/v1/doctors/:id/availability?date=YYYY-MM-DD
   */
  async getDoctorAvailability(req, res, next) {
    try {
      const { id } = req.params;
      const { date } = req.query;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: 'Valid doctor ID is required.',
        });
      }

      const normalizedDate = normalizeAppointmentDate(date);
      if (!normalizedDate) {
        return res.status(400).json({
          success: false,
          message: 'Valid date query parameter (YYYY-MM-DD) is required.',
        });
      }

      const doctor = await Doctor.findById(id).lean();
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found.',
        });
      }

      const bookedAppointments = await Appointment.find({
        doctorId: id,
        date: normalizedDate,
        status: { $ne: 'cancelled' },
      })
        .select('timeSlot -_id')
        .lean();

      const occupiedSlots = bookedAppointments.map((item) => item.timeSlot);

      return res.status(200).json({
        success: true,
        doctorId: id,
        date: normalizedDate.toISOString().slice(0, 10),
        isAvailable: Boolean(doctor.isAvailable),
        occupiedSlots,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PATCH /api/v1/doctors/:id
   */
  async toggleAvailability(req, res, next) {
    try {
      const doctor = await Doctor.findById(req.params.id);
      if (!doctor) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found.',
        });
      }

      if (typeof req.body?.isAvailable === 'boolean') {
        doctor.isAvailable = req.body.isAvailable;
      } else {
        doctor.isAvailable = !doctor.isAvailable;
      }

      await doctor.save();
      cache.del(CACHE_KEYS.DOCTORS_ALL);

      return res.status(200).json({
        success: true,
        doctor,
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new DoctorController();

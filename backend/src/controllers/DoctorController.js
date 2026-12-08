const Doctor = require('../models/Doctor');
const { cache, CACHE_KEYS } = require('../config/cache');

/**
 * Handles doctor listing with node-cache and doctor availability updates.
 */
class DoctorController {
  constructor() {
    this.getDoctors = this.getDoctors.bind(this);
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

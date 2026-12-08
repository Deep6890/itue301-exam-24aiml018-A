const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const appointmentEvents = require('../events/appointmentEvents');
const {
  NEXT_STATUS_MAP,
  calculateFee,
  generateAppointmentNo,
  normalizeAppointmentDate,
} = require('../utils/appointmentUtils');

/**
 * Handles appointment booking, patient history retrieval, cancellation,
 * and doctor status progression.
 */
class AppointmentController {
  constructor() {
    this.createAppointment = this.createAppointment.bind(this);
    this.getMyAppointments = this.getMyAppointments.bind(this);
    this.getDoctorAppointments = this.getDoctorAppointments.bind(this);
    this.cancelAppointment = this.cancelAppointment.bind(this);
    this.updateStatus = this.updateStatus.bind(this);
  }

  /**
   * POST /api/v1/appointments
   */
  async createAppointment(req, res, next) {
    try {
      const patientId = req.user.id;
      const { doctorId, date, timeSlot, visitType = 'in-person' } = req.body;

      const doctor = await Doctor.findById(doctorId);
      if (!doctor || !doctor.isAvailable) {
        return res.status(400).json({
          success: false,
          message: 'Selected doctor does not exist or is currently unavailable.',
        });
      }

      const normalizedDate = normalizeAppointmentDate(date);

      const existingAppointment = await Appointment.findOne({
        doctorId,
        date: normalizedDate,
        timeSlot,
        status: { $ne: 'cancelled' },
      });

      if (existingAppointment) {
        return res.status(409).json({
          success: false,
          message: 'This time slot is already booked for the selected doctor.',
        });
      }

      const fee = calculateFee(doctor.consultationFee, visitType);
      const appointmentNo = generateAppointmentNo();

      const appointment = await Appointment.create({
        appointmentNo,
        patientId,
        doctorId,
        date: normalizedDate,
        timeSlot,
        visitType,
        fee,
        status: 'booked',
      });

      appointmentEvents.emit('appointment-booked', {
        appointmentNo: appointment.appointmentNo,
        doctorName: doctor.name,
        date: normalizedDate.toISOString().slice(0, 10),
        timeSlot: appointment.timeSlot,
      });

      return res.status(201).json({
        success: true,
        appointmentNo: appointment.appointmentNo,
        appointment,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/v1/appointments/my
   */
  async getMyAppointments(req, res, next) {
    try {
      const records = await Appointment.find({ patientId: req.user.id })
        .sort({ date: -1, createdAt: -1 })
        .populate('doctorId', 'name specialization')
        .lean();

      const appointments = records.map((item) => ({
        ...item,
        doctorName: item.doctorId?.name ?? '',
        specialization: item.doctorId?.specialization ?? '',
      }));

      return res.status(200).json({
        success: true,
        appointments,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * GET /api/v1/appointments/doctor
   */
  async getDoctorAppointments(_req, res, next) {
    try {
      const records = await Appointment.find()
        .sort({ date: -1, timeSlot: 1, createdAt: -1 })
        .populate('patientId', 'name email phone')
        .populate('doctorId', 'name specialization')
        .lean();

      const appointments = records.map((item) => ({
        ...item,
        patientName: item.patientId?.name ?? '',
        patientEmail: item.patientId?.email ?? '',
        patientPhone: item.patientId?.phone ?? '',
        doctorName: item.doctorId?.name ?? '',
        specialization: item.doctorId?.specialization ?? '',
      }));

      return res.status(200).json({
        success: true,
        appointments,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PATCH /api/v1/appointments/:id/cancel
   */
  async cancelAppointment(req, res, next) {
    try {
      const appointment = await Appointment.findById(req.params.id);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found.',
        });
      }

      if (appointment.patientId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'You are not authorized to cancel this appointment.',
        });
      }

      if (appointment.status !== 'booked') {
        return res.status(400).json({
          success: false,
          message: 'Only booked appointments can be cancelled.',
        });
      }

      appointment.status = 'cancelled';
      await appointment.save();

      return res.status(200).json({
        success: true,
        appointment,
      });
    } catch (error) {
      return next(error);
    }
  }

  /**
   * PATCH /api/v1/appointments/:id/status
   */
  async updateStatus(req, res, next) {
    try {
      const appointment = await Appointment.findById(req.params.id);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found.',
        });
      }

      const nextStatus = req.body?.status;
      const expectedNext = NEXT_STATUS_MAP[appointment.status];

      if (!nextStatus || expectedNext !== nextStatus) {
        return res.status(400).json({
          success: false,
          message: `Invalid status transition from '${appointment.status}' to '${nextStatus}'.`,
        });
      }

      appointment.status = nextStatus;
      await appointment.save();

      return res.status(200).json({
        success: true,
        appointment,
      });
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new AppointmentController();

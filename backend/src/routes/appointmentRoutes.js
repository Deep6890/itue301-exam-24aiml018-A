const express = require('express');
const appointmentController = require('../controllers/AppointmentController');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');

const router = express.Router();

router.post(
  '/',
  authGuard,
  authorize('patient'),
  validateAppointment,
  appointmentController.createAppointment
);

router.get(
  '/my',
  authGuard,
  authorize('patient'),
  appointmentController.getMyAppointments
);

router.get(
  '/doctor',
  authGuard,
  authorize('doctor'),
  appointmentController.getDoctorAppointments
);

router.patch(
  '/:id/cancel',
  authGuard,
  authorize('patient'),
  appointmentController.cancelAppointment
);

router.patch(
  '/:id/status',
  authGuard,
  authorize('doctor'),
  appointmentController.updateStatus
);

module.exports = router;

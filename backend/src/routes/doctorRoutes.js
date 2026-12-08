const express = require('express');
const doctorController = require('../controllers/DoctorController');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();

router.get('/', doctorController.getDoctors);
router.get('/:id/availability', doctorController.getDoctorAvailability);
router.patch('/:id', authGuard, authorize('doctor'), doctorController.toggleAvailability);

module.exports = router;

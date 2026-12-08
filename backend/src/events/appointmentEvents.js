const EventEmitter = require('events');

/**
 * Custom EventEmitter class for MediSlot appointment lifecycle events.
 */
class AppointmentEvents extends EventEmitter {}

module.exports = new AppointmentEvents();

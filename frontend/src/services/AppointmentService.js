import { defaultApiClient } from './ApiClient.js';

/**
 * OOP service encapsulating appointment booking, listing, and cancellation requests.
 */
export class AppointmentService {
  /**
   * @param {import('./ApiClient.js').ApiClient} [client]
   */
  constructor(client = defaultApiClient) {
    this.client = client;
  }

  /**
   * Books a new appointment.
   * @param {{ doctorId: string, date: string, timeSlot: string, visitType: string }} payload
   * @param {string} token
   * @returns {Promise<any>}
   */
  bookAppointment(payload, token) {
    return this.client.post('/api/v1/appointments', payload, { token });
  }

  /**
   * Retrieves the authenticated patient's appointments.
   * @param {string} token
   * @returns {Promise<any>}
   */
  getMyAppointments(token) {
    return this.client.get('/api/v1/appointments/my', { token });
  }

  /**
   * Cancels a booked appointment by ID.
   * @param {string} id
   * @param {string} token
   * @returns {Promise<any>}
   */
  cancelAppointment(id, token) {
    return this.client.patch(`/api/v1/appointments/${encodeURIComponent(id)}/cancel`, undefined, {
      token,
    });
  }

  /**
   * Retrieves clinic appointments for the Doctor Panel (doctor role required).
   * @param {string} token
   * @returns {Promise<any>}
   */
  getDoctorAppointments(token) {
    return this.client.get('/api/v1/appointments/doctor', { token });
  }

  /**
   * Advances an appointment to the next allowed status (doctor role required).
   * @param {string} id
   * @param {string} status
   * @param {string} token
   * @returns {Promise<any>}
   */
  updateAppointmentStatus(id, status, token) {
    return this.client.patch(
      `/api/v1/appointments/${encodeURIComponent(id)}/status`,
      { status },
      { token }
    );
  }
}

export const appointmentService = new AppointmentService();

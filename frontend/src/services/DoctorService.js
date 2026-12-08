import { defaultApiClient } from './ApiClient.js';

/**
 * OOP service encapsulating doctor directory API requests.
 */
export class DoctorService {
  /**
   * @param {import('./ApiClient.js').ApiClient} [client]
   */
  constructor(client = defaultApiClient) {
    this.client = client;
  }

  /**
   * Fetches all doctors from the backend.
   * @param {string|null} [token]
   * @returns {Promise<any>}
   */
  getDoctors(token = null) {
    return this.client.get('/api/v1/doctors', { token });
  }

  /**
   * Fetches doctor availability and occupied slots for a given YYYY-MM-DD date.
   * @param {string} doctorId
   * @param {string} date
   * @param {string|null} [token]
   * @returns {Promise<{ success: boolean, doctorId: string, date: string, isAvailable: boolean, occupiedSlots: string[] }>}
   */
  getDoctorAvailability(doctorId, date, token = null) {
    return this.client.get(
      `/api/v1/doctors/${encodeURIComponent(doctorId)}/availability?date=${encodeURIComponent(date)}`,
      { token }
    );
  }

  /**
   * Toggles or updates a doctor's availability (doctor role required).
   * @param {string} doctorId
   * @param {{ isAvailable?: boolean }} payload
   * @param {string} token
   * @returns {Promise<any>}
   */
  updateAvailability(doctorId, payload, token) {
    return this.client.patch(`/api/v1/doctors/${encodeURIComponent(doctorId)}`, payload, {
      token,
    });
  }
}

export const doctorService = new DoctorService();

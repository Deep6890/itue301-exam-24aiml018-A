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
}

export const doctorService = new DoctorService();

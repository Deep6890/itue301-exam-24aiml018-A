import { defaultApiClient } from './ApiClient.js';

/**
 * OOP service encapsulating authentication API requests.
 */
export class AuthService {
  /**
   * @param {import('./ApiClient.js').ApiClient} [client]
   */
  constructor(client = defaultApiClient) {
    this.client = client;
  }

  /**
   * Registers a new patient account.
   * @param {{ name: string, email: string, password: string, phone?: string }} payload
   * @returns {Promise<{ success: boolean, user: Object }>}
   */
  register(payload) {
    return this.client.post('/api/v1/auth/register', payload);
  }

  /**
   * Authenticates a user with email and password.
   * @param {{ email: string, password: string }} credentials
   * @returns {Promise<{ user: Object, token: string, role?: string }>}
   */
  login(credentials) {
    return this.client.post('/api/v1/auth/login', credentials);
  }
}

export const authService = new AuthService();

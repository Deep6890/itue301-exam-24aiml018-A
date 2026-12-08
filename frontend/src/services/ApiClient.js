/**
 * Custom Error preserving HTTP status code and parsed response payload.
 */
export class ApiError extends Error {
  /**
   * @param {string} message
   * @param {number} status
   * @param {Object|null} [data=null]
   */
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Base OOP HTTP client encapsulating fetch requests, JSON parsing,
 * Bearer token injection, and normalized ApiError throwing.
 */
export class ApiClient {
  /**
   * @param {string} [baseUrl]
   */
  constructor(baseUrl = import.meta.env?.VITE_API_BASE_URL ?? '') {
    this.baseUrl = baseUrl;
  }

  /**
   * Executes an HTTP request and returns parsed JSON payload.
   *
   * @param {string} path
   * @param {Object} [options]
   * @param {string} [options.method='GET']
   * @param {Object} [options.body]
   * @param {string|null} [options.token]
   * @param {Object} [options.headers]
   * @returns {Promise<any>}
   */
  async request(path, { method = 'GET', body, token = null, headers = {} } = {}) {
    const requestHeaders = {
      'Content-Type': 'application/json',
      ...headers,
    };

    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const contentType = response.headers.get('content-type') ?? '';
    const data = contentType.includes('application/json')
      ? await response.json().catch(() => null)
      : null;

    if (!response.ok) {
      const message =
        data?.message || data?.error || `Request failed with status ${response.status}`;
      throw new ApiError(message, response.status, data);
    }

    if (!contentType.includes('application/json')) {
      throw new ApiError(
        'Expected JSON response from API server. Ensure the backend is running.',
        response.status,
        null
      );
    }

    return data;
  }

  get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' });
  }

  post(path, body, options = {}) {
    return this.request(path, { ...options, method: 'POST', body });
  }

  patch(path, body, options = {}) {
    return this.request(path, { ...options, method: 'PATCH', body });
  }
}

export const defaultApiClient = new ApiClient();

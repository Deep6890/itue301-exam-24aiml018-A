const path = require('path');
const dotenv = require('dotenv');

/**
 * Loads and exposes validated application environment variables.
 */
class EnvConfig {
  constructor() {
    dotenv.config({ path: path.resolve(__dirname, '../../.env') });
  }

  get port() {
    return Number(process.env.PORT) || 5000;
  }

  get mongoUri() {
    return process.env.MONGO_URI || '';
  }

  get jwtSecret() {
    return process.env.JWT_SECRET || '';
  }

  get jwtExpiresIn() {
    return '1h';
  }
}

module.exports = new EnvConfig();

const mongoose = require('mongoose');

/**
 * Manages reusable Mongoose database connectivity.
 */
class DatabaseConnection {
  /**
   * Connects to MongoDB using the supplied URI.
   * @param {string} mongoUri
   * @returns {Promise<typeof mongoose>}
   */
  async connect(mongoUri) {
    if (!mongoUri || mongoUri === 'your_mongodb_connection_string') {
      throw new Error('MONGO_URI is not configured in environment variables');
    }

    try {
      const conn = await mongoose.connect(mongoUri);
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      console.error(`MongoDB connection error: ${error.message}`);
      throw error;
    }
  }

  /**
   * Gracefully closes the active Mongoose connection.
   * @returns {Promise<void>}
   */
  async disconnect() {
    await mongoose.disconnect();
  }
}

module.exports = new DatabaseConnection();

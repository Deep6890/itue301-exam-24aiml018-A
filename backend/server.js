const express = require('express');
const cors = require('cors');
const env = require('./src/config/env');
const db = require('./src/db/connection');
const requestLogger = require('./src/middleware/requestLogger');
const { notFoundHandler, errorHandler } = require('./src/middleware/errorHandler');
const { registerReminderListener } = require('./src/listeners/reminderListener');
const authRoutes = require('./src/routes/authRoutes');
const doctorRoutes = require('./src/routes/doctorRoutes');
const appointmentRoutes = require('./src/routes/appointmentRoutes');

function createApp() {
  const app = express();

  // Global middleware
  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);

  // API routes
  app.use('/api/v1/auth', authRoutes);
  app.use('/api/v1/doctors', doctorRoutes);
  app.use('/api/v1/appointments', appointmentRoutes);

  // Not-found and error handling middleware
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function startServer() {
  try {
    await db.connect(env.mongoUri);
    registerReminderListener();

    const app = createApp();
    app.listen(env.port, () => {
      console.log(`MediSlot backend running on port ${env.port}`);
    });
  } catch (error) {
    console.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { createApp, startServer };

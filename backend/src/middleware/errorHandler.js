/**
 * Handles requests to unknown routes.
 */
function notFoundHandler(_req, res) {
  return res.status(404).json({
    success: false,
    message: 'Route not found.',
  });
}

/**
 * Global error-handling middleware returning structured JSON without stack traces.
 */
function errorHandler(err, _req, res, _next) {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', ') || 'Validation error.',
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path || 'identifier'}.`,
    });
  }

  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyPattern || {})[0] || 'resource';
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${duplicateField}.`,
    });
  }

  const statusCode = err.statusCode || err.status || 500;
  const message =
    statusCode >= 500 ? 'Internal server error.' : err.message || 'Request failed.';

  return res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};

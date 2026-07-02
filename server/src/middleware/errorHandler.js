/**
 * Global Error Handling Middleware
 * Intercepts unhandled errors and format them into clean JSON payloads
 */
export const errorHandler = (err, req, res, _next) => {
  console.error('[SERVER UNHANDLED EXCEPTION]:', err);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    status: 'ERROR',
    message: err.message || 'Internal Server Error',
    // Only return stack trace in non-production environments
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

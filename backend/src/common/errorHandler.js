/**
 * Global Express Error Handler Middleware
 */
const { sendError } = require('./response');

function errorHandler(err, req, res, next) {
  console.error('[System Error]:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Đã xảy ra lỗi nội bộ máy chủ';

  return sendError(res, message, err, statusCode);
}

module.exports = errorHandler;


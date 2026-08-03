const { logger } = require("../shared/logger");

function errorMiddleware(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) {
    logger.error(
      {
        err: error,
        requestId: req.id,
        method: req.method,
        path: req.originalUrl
      },
      "Unhandled request error"
    );
  } else {
    logger.warn(
      {
        requestId: req.id,
        method: req.method,
        path: req.originalUrl,
        statusCode,
        message: error.message
      },
      "Request failed"
    );
  }

  res.status(statusCode).json({
    ok: false,
    message: error.message || "Internal server error",
    errors: Array.isArray(error.errors) && error.errors.length > 0 ? error.errors : undefined,
    details: error.details
  });
}

module.exports = errorMiddleware;

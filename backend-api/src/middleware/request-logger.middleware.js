const crypto = require("crypto");
const pinoHttp = require("pino-http");

const { logger } = require("../shared/logger");

const requestLogger = pinoHttp({
  logger,
  genReqId(req, res) {
    const requestId = req.headers["x-request-id"] || crypto.randomUUID();
    res.setHeader("X-Request-Id", requestId);
    return requestId;
  },
  customProps(req) {
    return {
      requestId: req.id
    };
  }
});

module.exports = {
  requestLogger
};

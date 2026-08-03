const pino = require("pino");

const isTest = process.env.NODE_ENV === "test";

const logger = pino({
  level: isTest ? "silent" : process.env.LOG_LEVEL || "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "res.headers.set-cookie",
      "*.password",
      "*.token",
      "*.secret"
    ],
    remove: true
  }
});

module.exports = {
  logger
};

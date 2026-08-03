const { rateLimit } = require("express-rate-limit");

function numberFromEnv(name, fallback) {
  const value = Number(process.env[name]);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function buildRateLimit(options) {
  return rateLimit({
    windowMs: options.windowMs,
    limit: options.limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skipSuccessfulRequests: Boolean(options.skipSuccessfulRequests),
    skip: options.skip,
    handler(req, res) {
      res.status(429).json({
        ok: false,
        message: "Too many requests. Please try again later."
      });
    }
  });
}

const apiRateLimit = buildRateLimit({
  windowMs: numberFromEnv("API_RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000),
  limit: numberFromEnv("API_RATE_LIMIT_MAX", 300),
  skip: (req) => req.path === "/health" || req.path === "/health/"
});

const authRateLimit = buildRateLimit({
  windowMs: numberFromEnv("AUTH_RATE_LIMIT_WINDOW_MS", 15 * 60 * 1000),
  limit: numberFromEnv("AUTH_RATE_LIMIT_MAX", 20)
});

const webhookRateLimit = buildRateLimit({
  windowMs: numberFromEnv("WEBHOOK_RATE_LIMIT_WINDOW_MS", 60 * 1000),
  limit: numberFromEnv("WEBHOOK_RATE_LIMIT_MAX", 120)
});

module.exports = {
  apiRateLimit,
  authRateLimit,
  webhookRateLimit
};

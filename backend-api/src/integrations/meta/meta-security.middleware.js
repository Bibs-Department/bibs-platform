const { AppError } = require("../../shared/errors/app-error");
const {
  isMetaWebhookPayload,
  verifyMetaSignature
} = require("./meta.client");

function requireMetaWebhookSignature(req, res, next) {
  if (!isMetaWebhookPayload(req.body)) {
    return next();
  }

  const result = verifyMetaSignature({
    signatureHeader: req.headers["x-hub-signature-256"],
    rawBody: req.rawBody
  });

  if (!result.ok) {
    return next(new AppError(result.message || "Invalid webhook signature", result.statusCode || 401));
  }

  req.metaSignature = result;
  return next();
}

module.exports = {
  requireMetaWebhookSignature
};

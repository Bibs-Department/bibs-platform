const {
  failIfErrors,
  isBoolean,
  isEnumValue,
  isNonEmptyString,
  isPlainObject,
  isValidNumber,
  isValidObjectId,
  isValidUrl
} = require("../../../shared/validation.helpers");
const { AppError } = require("../../../shared/errors/app-error");
const {
  MESSAGE_SENDERS,
  MESSAGE_TYPES
} = require("../../../../../shared/contracts/api-contracts");

function validateInstagramWebhookPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  const isMetaWebhookEnvelope = Boolean(payload.object && Array.isArray(payload.entry));

  if (!isMetaWebhookEnvelope) {
    if (!isNonEmptyString(payload.instagramThreadId)) {
      errors.push("instagramThreadId is required");
    }

    if (
      !isNonEmptyString(payload.instagramUserId) &&
      !isNonEmptyString(payload.instagramUsername)
    ) {
      errors.push("instagramUserId or instagramUsername is required");
    }

    if (!isNonEmptyString(payload.text) && !isValidUrl(payload.imageUrl)) {
      errors.push("webhook payload must include text or a valid imageUrl");
    }

    if (payload.type !== undefined && !isEnumValue(payload.type, MESSAGE_TYPES)) {
      errors.push(`type must be one of: ${MESSAGE_TYPES.join(", ")}`);
    }

    if (
      payload.aiConfidence !== undefined &&
      (!isValidNumber(payload.aiConfidence) ||
        Number(payload.aiConfidence) < 0 ||
        Number(payload.aiConfidence) > 1)
    ) {
      errors.push("aiConfidence must be a number between 0 and 1");
    }
  } else if (!payload.object || !Array.isArray(payload.entry) || payload.entry.length === 0) {
    errors.push("Meta webhook payload must include a non-empty entry array");
  }

  return failIfErrors(errors, next);
}

function validateConversationReplyPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Reply payload must be a non-empty object", 400));
  }

  if (!isNonEmptyString(payload.text) && !isValidUrl(payload.imageUrl)) {
    errors.push("reply must include text or a valid imageUrl");
  }

  if (payload.sender !== undefined && !isEnumValue(payload.sender, MESSAGE_SENDERS)) {
    errors.push(`sender must be one of: ${MESSAGE_SENDERS.join(", ")}`);
  }

  if (payload.type !== undefined && !isEnumValue(payload.type, MESSAGE_TYPES)) {
    errors.push(`type must be one of: ${MESSAGE_TYPES.join(", ")}`);
  }

  if (
    payload.aiConfidence !== undefined &&
    (!isValidNumber(payload.aiConfidence) ||
      Number(payload.aiConfidence) < 0 ||
      Number(payload.aiConfidence) > 1)
  ) {
    errors.push("aiConfidence must be a number between 0 and 1");
  }

  if (payload.markResolved !== undefined && !isBoolean(payload.markResolved)) {
    errors.push("markResolved must be a boolean");
  }

  if (payload.matchedProductIds !== undefined) {
    if (
      !Array.isArray(payload.matchedProductIds) ||
      payload.matchedProductIds.some((item) => !isValidObjectId(item))
    ) {
      errors.push("matchedProductIds must be an array of valid product ids");
    }
  }

  return failIfErrors(errors, next);
}

function validateBuyIntentPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Buy intent payload must be a non-empty object", 400));
  }

  if (payload.summary !== undefined && !isNonEmptyString(payload.summary)) {
    errors.push("summary must be a non-empty string");
  }

  if (payload.productLinks !== undefined) {
    if (
      !Array.isArray(payload.productLinks) ||
      payload.productLinks.some((item) => !isValidUrl(item))
    ) {
      errors.push("productLinks must be an array of valid http or https URLs");
    }
  }

  if (payload.productIds !== undefined) {
    if (
      !Array.isArray(payload.productIds) ||
      payload.productIds.some((item) => !isValidObjectId(item))
    ) {
      errors.push("productIds must be an array of valid product ids");
    }
  }

  if (payload.markHandled !== undefined && !isBoolean(payload.markHandled)) {
    errors.push("markHandled must be a boolean");
  }

  return failIfErrors(errors, next);
}

module.exports = {
  validateBuyIntentPayload,
  validateConversationReplyPayload,
  validateInstagramWebhookPayload
};

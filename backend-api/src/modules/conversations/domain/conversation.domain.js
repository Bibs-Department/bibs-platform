const mongoose = require("mongoose");
const { AppError } = require("../../../shared/errors/app-error");

function ensureObjectId(id, fieldName = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(`Invalid ${fieldName}`, 400);
}

function normalizeMessage(message = {}) {
  return {
    sender: message.sender || "customer",
    type: message.type || (message.imageUrl ? "image" : "text"),
    text: message.text ? String(message.text).trim() : "",
    imageUrl: message.imageUrl ? String(message.imageUrl).trim() : "",
    matchedProductIds: Array.isArray(message.matchedProductIds) ? message.matchedProductIds : [],
    aiConfidence:
      message.aiConfidence !== undefined && message.aiConfidence !== null
        ? Number(message.aiConfidence)
        : null,
    createdAt: message.createdAt ? new Date(message.createdAt) : new Date()
  };
}

function buildCustomerIdentityFromWebhook(payload = {}) {
  const instagramUserId = payload.instagramUserId ? String(payload.instagramUserId).trim() : "";
  const instagramUsername = payload.instagramUsername
    ? String(payload.instagramUsername).trim().toLowerCase()
    : "";
  if (!instagramUserId && !instagramUsername) {
    throw new AppError("Webhook payload must include instagramUserId or instagramUsername", 400);
  }
  const lookupConditions = [];
  if (instagramUserId) lookupConditions.push({ instagramUserId });
  if (instagramUsername) lookupConditions.push({ instagramUsername });
  return { instagramUserId, instagramUsername, lookupConditions };
}

function buildConversationFilters(query = {}) {
  const filters = {};
  if (query.status) filters.status = String(query.status).trim();
  if (query.needsHandoff !== undefined) filters.needsHandoff = query.needsHandoff === "true";
  if (query.customerId) {
    ensureObjectId(query.customerId, "customer id");
    filters.customerId = query.customerId;
  }
  return filters;
}

function assertFound(value, message) {
  if (!value) throw new AppError(message, 404);
}

module.exports = {
  assertFound,
  buildConversationFilters,
  buildCustomerIdentityFromWebhook,
  ensureObjectId,
  normalizeMessage
};

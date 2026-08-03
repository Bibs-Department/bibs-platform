const mongoose = require("mongoose");
const { AppError } = require("../../../shared/errors/app-error");

function ensureObjectId(id, fieldName = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(`Invalid ${fieldName}`, 400);
}

function buildHandoffFilters(query = {}) {
  const filters = {};
  if (query.status) filters.status = String(query.status).trim();
  if (query.priority) filters.priority = String(query.priority).trim();
  if (query.customerId) {
    ensureObjectId(query.customerId, "customer id");
    filters.customerId = query.customerId;
  }
  return filters;
}

function applyHandoffUpdate(handoff, payload = {}) {
  ["status", "priority", "summary"].forEach((field) => {
    if (payload[field] !== undefined) handoff[field] = payload[field];
  });
  if (payload.assignedTo !== undefined) handoff.assignedTo = payload.assignedTo || null;
  if (payload.resolvedBy !== undefined) handoff.resolvedBy = payload.resolvedBy || null;
  if (payload.resolvedNote !== undefined) handoff.resolvedNote = payload.resolvedNote || "";
  return handoff;
}

function markConversationHandoff(conversation) {
  conversation.needsHandoff = true;
  conversation.status = "waiting_human";
  return conversation;
}

function markConversationResolved(conversation) {
  conversation.needsHandoff = false;
  conversation.status = "resolved";
  return conversation;
}

function isResolvedStatus(status) {
  return status === "resolved";
}

function assertFound(value, message) {
  if (!value) throw new AppError(message, 404);
}

module.exports = {
  applyHandoffUpdate,
  assertFound,
  buildHandoffFilters,
  ensureObjectId,
  isResolvedStatus,
  markConversationHandoff,
  markConversationResolved
};

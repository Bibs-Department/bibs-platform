const {
  failIfErrors,
  isEnumValue,
  isNonEmptyString,
  isPlainObject,
  isValidObjectId
} = require("../../../shared/validation.helpers");
const { AppError } = require("../../../shared/errors/app-error");
const {
  HANDOFF_PRIORITIES,
  HANDOFF_REASONS,
  HANDOFF_STATUSES
} = require("../../../../../shared/contracts/api-contracts");

function validateHandoffPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Handoff payload must be a non-empty object", 400));
  }

  if (!isValidObjectId(payload.customerId)) {
    errors.push("customerId must be a valid customer id");
  }

  if (!isValidObjectId(payload.conversationId)) {
    errors.push("conversationId must be a valid conversation id");
  }

  if (!isEnumValue(payload.reason, HANDOFF_REASONS)) {
    errors.push(`reason must be one of: ${HANDOFF_REASONS.join(", ")}`);
  }

  if (payload.status !== undefined && !isEnumValue(payload.status, HANDOFF_STATUSES)) {
    errors.push(`status must be one of: ${HANDOFF_STATUSES.join(", ")}`);
  }

  if (
    payload.priority !== undefined &&
    !isEnumValue(payload.priority, HANDOFF_PRIORITIES)
  ) {
    errors.push(`priority must be one of: ${HANDOFF_PRIORITIES.join(", ")}`);
  }

  if (payload.summary !== undefined && !isNonEmptyString(payload.summary)) {
    errors.push("summary must be a non-empty string");
  }

  return failIfErrors(errors, next);
}

function validateHandoffUpdatePayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Handoff update payload must be a non-empty object", 400));
  }

  if (payload.status !== undefined && !isEnumValue(payload.status, HANDOFF_STATUSES)) {
    errors.push(`status must be one of: ${HANDOFF_STATUSES.join(", ")}`);
  }

  if (
    payload.priority !== undefined &&
    !isEnumValue(payload.priority, HANDOFF_PRIORITIES)
  ) {
    errors.push(`priority must be one of: ${HANDOFF_PRIORITIES.join(", ")}`);
  }

  if (payload.summary !== undefined && !isNonEmptyString(payload.summary)) {
    errors.push("summary must be a non-empty string");
  }

  if (
    payload.assignedTo !== undefined &&
    payload.assignedTo !== null &&
    payload.assignedTo !== "" &&
    !isValidObjectId(payload.assignedTo)
  ) {
    errors.push("assignedTo must be a valid admin id");
  }

  if (
    payload.resolvedBy !== undefined &&
    payload.resolvedBy !== null &&
    payload.resolvedBy !== "" &&
    !isValidObjectId(payload.resolvedBy)
  ) {
    errors.push("resolvedBy must be a valid admin id");
  }

  if (payload.resolvedNote !== undefined && !isNonEmptyString(payload.resolvedNote)) {
    errors.push("resolvedNote must be a non-empty string");
  }

  return failIfErrors(errors, next);
}

module.exports = {
  validateHandoffPayload,
  validateHandoffUpdatePayload
};

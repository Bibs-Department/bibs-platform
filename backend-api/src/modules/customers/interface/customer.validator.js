const {
  failIfErrors,
  isEnumValue,
  isNonEmptyString,
  isPlainObject
} = require("../../../shared/validation.helpers");
const { AppError } = require("../../../shared/errors/app-error");
const {
  CUSTOMER_LANGUAGES,
  CUSTOMER_SOURCES
} = require("../../../../../shared/contracts/api-contracts");

function validateCustomerPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Customer payload must be a non-empty object", 400));
  }

  const hasIdentity = [
    payload.fullName,
    payload.phone,
    payload.instagramUserId,
    payload.instagramUsername
  ].some(isNonEmptyString);

  if (!hasIdentity) {
    errors.push(
      "customer must include at least one identifier: fullName, phone, instagramUserId, or instagramUsername"
    );
  }

  if (payload.fullName !== undefined && !isNonEmptyString(payload.fullName)) {
    errors.push("fullName must be a non-empty string");
  }

  if (payload.phone !== undefined && !isNonEmptyString(payload.phone)) {
    errors.push("phone must be a non-empty string");
  }

  if (payload.instagramUserId !== undefined && !isNonEmptyString(payload.instagramUserId)) {
    errors.push("instagramUserId must be a non-empty string");
  }

  if (
    payload.instagramUsername !== undefined &&
    !isNonEmptyString(payload.instagramUsername)
  ) {
    errors.push("instagramUsername must be a non-empty string");
  }

  if (payload.source !== undefined && !isEnumValue(payload.source, CUSTOMER_SOURCES)) {
    errors.push(`source must be one of: ${CUSTOMER_SOURCES.join(", ")}`);
  }

  if (
    payload.preferredLanguage !== undefined &&
    !isEnumValue(payload.preferredLanguage, CUSTOMER_LANGUAGES)
  ) {
    errors.push(`preferredLanguage must be one of: ${CUSTOMER_LANGUAGES.join(", ")}`);
  }

  if (payload.defaultAddress !== undefined) {
    if (!isPlainObject(payload.defaultAddress)) {
      errors.push("defaultAddress must be an object");
    } else if (
      payload.defaultAddress.fullText !== undefined &&
      !isNonEmptyString(payload.defaultAddress.fullText)
    ) {
      errors.push("defaultAddress.fullText must be a non-empty string");
    }
  }

  return failIfErrors(errors, next);
}

module.exports = {
  validateCustomerPayload
};

const mongoose = require("mongoose");

const { AppError } = require("./errors/app-error");

function buildValidationError(errors) {
  const error = new AppError("Validation failed", 400);
  error.errors = errors;
  return error;
}

function failIfErrors(errors, next) {
  if (errors.length > 0) {
    return next(buildValidationError(errors));
  }

  return next();
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidObjectId(value) {
  return Boolean(value) && mongoose.Types.ObjectId.isValid(value);
}

function isValidNumber(value) {
  if (value === "" || value === null || value === undefined) {
    return false;
  }

  return !Number.isNaN(Number(value));
}

function isNonNegativeNumber(value) {
  return isValidNumber(value) && Number(value) >= 0;
}

function isPositiveNumber(value) {
  return isValidNumber(value) && Number(value) > 0;
}

function isBoolean(value) {
  return typeof value === "boolean";
}

function isValidUrl(value) {
  if (!isNonEmptyString(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (error) {
    return false;
  }
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEnumValue(value, allowedValues) {
  return allowedValues.includes(value);
}

module.exports = {
  failIfErrors,
  isBoolean,
  isEnumValue,
  isNonEmptyString,
  isNonNegativeNumber,
  isPlainObject,
  isPositiveNumber,
  isValidNumber,
  isValidObjectId,
  isValidUrl
};

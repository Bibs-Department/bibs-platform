const {
  failIfErrors,
  isBoolean,
  isEnumValue,
  isNonEmptyString,
  isNonNegativeNumber,
  isPlainObject,
  isValidNumber,
  isValidObjectId,
  isValidUrl
} = require("../../../shared/validation.helpers");
const { AppError } = require("../../../shared/errors/app-error");
const { PRODUCT_STOCK_STATUSES } = require("../../../../../shared/contracts/api-contracts");
const REQUIRED_CREATE_FIELDS = ["name", "slug", "category", "price", "websiteUrl"];

function validateStringArray(fieldName, value, errors) {
  if (value === undefined) {
    return;
  }

  if (!Array.isArray(value) || value.some((item) => !isNonEmptyString(item))) {
    errors.push(`${fieldName} must be an array of non-empty strings`);
  }
}

function validateProductPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];
  const isCreate = req.method === "POST";

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Product payload must be a non-empty object", 400));
  }

  if (isCreate) {
    REQUIRED_CREATE_FIELDS.forEach((field) => {
      if (
        (field === "price" && !isValidNumber(payload[field])) ||
        (field !== "price" && !isNonEmptyString(payload[field]))
      ) {
        errors.push(`${field} is required`);
      }
    });
  }

  if (payload.name !== undefined && !isNonEmptyString(payload.name)) {
    errors.push("name must be a non-empty string");
  }

  if (payload.slug !== undefined && !isNonEmptyString(payload.slug)) {
    errors.push("slug must be a non-empty string");
  }

  if (payload.category !== undefined && !isNonEmptyString(payload.category)) {
    errors.push("category must be a non-empty string");
  }

  if (payload.price !== undefined && !isNonNegativeNumber(payload.price)) {
    errors.push("price must be a non-negative number");
  }

  if (payload.stockQuantity !== undefined && !isNonNegativeNumber(payload.stockQuantity)) {
    errors.push("stockQuantity must be a non-negative number");
  }

  if (payload.packSize !== undefined && payload.packSize !== null && !isNonNegativeNumber(payload.packSize)) {
    errors.push("packSize must be a non-negative number");
  }

  if (payload.websiteUrl !== undefined && !isValidUrl(payload.websiteUrl)) {
    errors.push("websiteUrl must be a valid http or https URL");
  }

  if (payload.coverImageUrl !== undefined && payload.coverImageUrl !== "" && !isValidUrl(payload.coverImageUrl)) {
    errors.push("coverImageUrl must be a valid http or https URL");
  }

  if (payload.currency !== undefined && !isNonEmptyString(payload.currency)) {
    errors.push("currency must be a non-empty string");
  }

  if (payload.stockStatus !== undefined && !isEnumValue(payload.stockStatus, PRODUCT_STOCK_STATUSES)) {
    errors.push(`stockStatus must be one of: ${PRODUCT_STOCK_STATUSES.join(", ")}`);
  }

  if (payload.isActive !== undefined && !isBoolean(payload.isActive)) {
    errors.push("isActive must be a boolean");
  }

  if (payload.size !== undefined) {
    if (!isPlainObject(payload.size)) {
      errors.push("size must be an object");
    } else {
      if (payload.size.value !== undefined && !isNonNegativeNumber(payload.size.value)) {
        errors.push("size.value must be a non-negative number");
      }

      if (payload.size.unit !== undefined && !isNonEmptyString(payload.size.unit)) {
        errors.push("size.unit must be a non-empty string");
      }
    }
  }

  if (payload.ageRange !== undefined) {
    if (!isPlainObject(payload.ageRange)) {
      errors.push("ageRange must be an object");
    } else {
      if (
        payload.ageRange.minMonths !== undefined &&
        payload.ageRange.minMonths !== null &&
        !isNonNegativeNumber(payload.ageRange.minMonths)
      ) {
        errors.push("ageRange.minMonths must be a non-negative number");
      }

      if (
        payload.ageRange.maxMonths !== undefined &&
        payload.ageRange.maxMonths !== null &&
        !isNonNegativeNumber(payload.ageRange.maxMonths)
      ) {
        errors.push("ageRange.maxMonths must be a non-negative number");
      }

      if (payload.ageRange.label !== undefined && !isNonEmptyString(payload.ageRange.label)) {
        errors.push("ageRange.label must be a non-empty string");
      }
    }
  }

  validateStringArray("tags", payload.tags, errors);
  validateStringArray("keywords", payload.keywords, errors);
  validateStringArray("aliases", payload.aliases, errors);
  validateStringArray("instagramKeywords", payload.instagramKeywords, errors);
  validateStringArray("colors", payload.colors, errors);
  validateStringArray("imageLabels", payload.imageLabels, errors);
  validateStringArray("visualKeywords", payload.visualKeywords, errors);

  if (payload.imageUrls !== undefined) {
    if (
      !Array.isArray(payload.imageUrls) ||
      payload.imageUrls.some((item) => !isValidUrl(item))
    ) {
      errors.push("imageUrls must be an array of valid http or https URLs");
    }
  }

  if (payload.alternativeProductIds !== undefined) {
    if (
      !Array.isArray(payload.alternativeProductIds) ||
      payload.alternativeProductIds.some((item) => !isValidObjectId(item))
    ) {
      errors.push("alternativeProductIds must be an array of valid product ids");
    }
  }

  return failIfErrors(errors, next);
}

module.exports = {
  validateProductPayload
};

const {
  failIfErrors,
  isEnumValue,
  isNonEmptyString,
  isNonNegativeNumber,
  isPlainObject,
  isPositiveNumber,
  isValidObjectId
} = require("../../../shared/validation.helpers");
const { AppError } = require("../../../shared/errors/app-error");
const {
  DELIVERY_METHODS,
  ORDER_SOURCES,
  ORDER_STATUSES
} = require("../../../../../shared/contracts/api-contracts");

function validateOrderItems(items, errors) {
  if (!Array.isArray(items) || items.length === 0) {
    errors.push("items must be a non-empty array");
    return;
  }

  items.forEach((item, index) => {
    if (!isPlainObject(item)) {
      errors.push(`items[${index}] must be an object`);
      return;
    }

    if (
      item.productId !== undefined &&
      item.productId !== null &&
      !isValidObjectId(item.productId)
    ) {
      errors.push(`items[${index}].productId must be a valid product id`);
    }

    if (item.slug !== undefined && !isNonEmptyString(item.slug)) {
      errors.push(`items[${index}].slug must be a non-empty string`);
    }

    if (item.name !== undefined && !isNonEmptyString(item.name)) {
      errors.push(`items[${index}].name must be a non-empty string`);
    }

    if (!item.productId && !item.slug && !item.name) {
      errors.push(`items[${index}] must include productId, slug, or name`);
    }

    if (item.quantity !== undefined && !isPositiveNumber(item.quantity)) {
      errors.push(`items[${index}].quantity must be greater than 0`);
    }

    if (
      !item.productId &&
      !item.slug &&
      item.unitPrice === undefined &&
      item.name
    ) {
      errors.push(`items[${index}].unitPrice is required when only name is provided`);
    }

    if (item.unitPrice !== undefined && !isNonNegativeNumber(item.unitPrice)) {
      errors.push(`items[${index}].unitPrice must be a non-negative number`);
    }
  });
}

function validateOrderPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Order payload must be a non-empty object", 400));
  }

  validateOrderItems(payload.items, errors);

  if (payload.customerId !== undefined && payload.customerId !== null && !isValidObjectId(payload.customerId)) {
    errors.push("customerId must be a valid customer id");
  }

  if (!payload.customerId) {
    if (!isPlainObject(payload.customer)) {
      errors.push("customer is required when customerId is not provided");
    } else {
      const hasCustomerIdentity = [
        payload.customer.fullName,
        payload.customer.phone,
        payload.customer.instagramUserId,
        payload.customer.instagramUsername
      ].some(isNonEmptyString);

      if (!hasCustomerIdentity) {
        errors.push(
          "customer must include at least one identifier: fullName, phone, instagramUserId, or instagramUsername"
        );
      }
    }
  }

  if (payload.source !== undefined && !isEnumValue(payload.source, ORDER_SOURCES)) {
    errors.push(`source must be one of: ${ORDER_SOURCES.join(", ")}`);
  }

  if (
    payload.deliveryMethod !== undefined &&
    !isEnumValue(payload.deliveryMethod, DELIVERY_METHODS)
  ) {
    errors.push(`deliveryMethod must be one of: ${DELIVERY_METHODS.join(", ")}`);
  }

  if (payload.status !== undefined && !isEnumValue(payload.status, ORDER_STATUSES)) {
    errors.push(`status must be one of: ${ORDER_STATUSES.join(", ")}`);
  }

  if (
    payload.deliveryPrice !== undefined &&
    payload.deliveryPrice !== null &&
    !isNonNegativeNumber(payload.deliveryPrice)
  ) {
    errors.push("deliveryPrice must be a non-negative number");
  }

  if (payload.currency !== undefined && !isNonEmptyString(payload.currency)) {
    errors.push("currency must be a non-empty string");
  }

  if (
    payload.conversationId !== undefined &&
    payload.conversationId !== null &&
    !isValidObjectId(payload.conversationId)
  ) {
    errors.push("conversationId must be a valid conversation id");
  }

  if (payload.deliveryAddress !== undefined) {
    if (!isPlainObject(payload.deliveryAddress)) {
      errors.push("deliveryAddress must be an object");
    } else if (
      payload.deliveryAddress.fullText !== undefined &&
      !isNonEmptyString(payload.deliveryAddress.fullText)
    ) {
      errors.push("deliveryAddress.fullText must be a non-empty string");
    }
  }

  return failIfErrors(errors, next);
}

function validateOrderStatusPayload(req, res, next) {
  const payload = req.body || {};
  const errors = [];

  if (!isPlainObject(payload) || Object.keys(payload).length === 0) {
    return next(new AppError("Order status payload must be a non-empty object", 400));
  }

  if (!isNonEmptyString(payload.status)) {
    errors.push("status is required");
  } else if (!isEnumValue(payload.status, ORDER_STATUSES)) {
    errors.push(`status must be one of: ${ORDER_STATUSES.join(", ")}`);
  }

  return failIfErrors(errors, next);
}

module.exports = {
  validateOrderPayload,
  validateOrderStatusPayload
};

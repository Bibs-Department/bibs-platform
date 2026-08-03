const mongoose = require("mongoose");
const { AppError } = require("../../../shared/errors/app-error");

function ensureObjectId(id, fieldName = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
}

function normalizeCustomerPayload(payload = {}) {
  const normalizedPayload = { ...payload };

  if (payload.instagramUsername !== undefined) {
    normalizedPayload.instagramUsername = String(payload.instagramUsername).trim().toLowerCase();
  }

  if (payload.defaultAddress) {
    normalizedPayload.defaultAddress = {
      city: payload.defaultAddress.city ? String(payload.defaultAddress.city).trim() : "",
      district: payload.defaultAddress.district ? String(payload.defaultAddress.district).trim() : "",
      fullText: payload.defaultAddress.fullText ? String(payload.defaultAddress.fullText).trim() : ""
    };
  }

  if (payload.preferredLanguage !== undefined) {
    normalizedPayload.preferredLanguage = String(payload.preferredLanguage).trim().toLowerCase();
  }

  return normalizedPayload;
}

function buildCustomerFilters(query = {}) {
  const filters = {};

  if (query.source) {
    filters.source = String(query.source).trim().toLowerCase();
  }

  if (query.q) {
    const regex = new RegExp(String(query.q).trim(), "i");
    filters.$or = [{ fullName: regex }, { phone: regex }, { instagramUsername: regex }];
  }

  return filters;
}

function assertCustomerFound(customer) {
  if (!customer) throw new AppError("Customer not found", 404);
}

module.exports = {
  assertCustomerFound,
  buildCustomerFilters,
  ensureObjectId,
  normalizeCustomerPayload
};

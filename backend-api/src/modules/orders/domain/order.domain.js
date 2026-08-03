const mongoose = require("mongoose");
const { AppError } = require("../../../shared/errors/app-error");

function ensureObjectId(id, fieldName = "id") {
  if (!mongoose.Types.ObjectId.isValid(id)) throw new AppError(`Invalid ${fieldName}`, 400);
}

function normalizeAddress(address = {}) {
  return {
    city: address.city ? String(address.city).trim() : "",
    district: address.district ? String(address.district).trim() : "",
    fullText: address.fullText ? String(address.fullText).trim() : ""
  };
}

function normalizeOrderFilters(query = {}) {
  const filters = {};
  if (query.status) filters.status = String(query.status).trim();
  if (query.source) filters.source = String(query.source).trim();
  if (query.customerId) {
    ensureObjectId(query.customerId, "customer id");
    filters.customerId = query.customerId;
  }
  if (query.dateFrom || query.dateTo) {
    filters.createdAt = {};
    if (query.dateFrom) filters.createdAt.$gte = new Date(query.dateFrom);
    if (query.dateTo) filters.createdAt.$lte = new Date(query.dateTo);
  }
  return filters;
}

function buildCustomerIdentityConditions(customerData = {}) {
  const lookupConditions = [];
  if (customerData.instagramUserId) {
    lookupConditions.push({ instagramUserId: String(customerData.instagramUserId).trim() });
  }
  if (customerData.phone) {
    lookupConditions.push({ phone: String(customerData.phone).trim() });
  }
  return lookupConditions;
}

function applyCustomerData(customer, payload = {}) {
  const customerData = payload.customer || {};
  customer.fullName = customerData.fullName || customer.fullName;
  customer.phone = customerData.phone || customer.phone;
  customer.instagramUsername =
    customerData.instagramUsername !== undefined
      ? String(customerData.instagramUsername).trim().toLowerCase()
      : customer.instagramUsername;
  customer.source = payload.source || customer.source;
  if (customerData.defaultAddress || payload.deliveryAddress) {
    customer.defaultAddress = normalizeAddress(customerData.defaultAddress || payload.deliveryAddress);
  }
  return customer;
}

function buildCustomerCreatePayload(payload = {}) {
  const customerData = payload.customer || {};
  return {
    fullName: customerData.fullName || "",
    phone: customerData.phone || "",
    instagramUserId: customerData.instagramUserId || null,
    instagramUsername: customerData.instagramUsername
      ? String(customerData.instagramUsername).trim().toLowerCase()
      : "",
    source: payload.source || "instagram",
    defaultAddress: normalizeAddress(customerData.defaultAddress || payload.deliveryAddress)
  };
}

function buildOrderItem(item, productDoc) {
  const quantity = Number(item.quantity) || 1;
  const name = item.name || productDoc?.name;
  const slug = item.slug || productDoc?.slug || "";
  const unitPrice = item.unitPrice !== undefined ? Number(item.unitPrice) : productDoc?.price;

  if (!name) throw new AppError("Each order item must include a valid product name", 400);
  if (unitPrice === undefined || Number.isNaN(unitPrice)) {
    throw new AppError("Each order item must include a valid unit price", 400);
  }

  return {
    productId: productDoc?._id || item.productId || null,
    name,
    slug,
    quantity,
    unitPrice,
    lineTotal: quantity * unitPrice
  };
}

function ensureOrderItems(items = []) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError("Order must contain at least one item", 400);
  }
}

function normalizeOrderStatus(status) {
  const normalizedStatus = status ? String(status).trim() : "";
  if (!normalizedStatus) throw new AppError("Order status is required", 400);
  return normalizedStatus;
}

function buildOrderCreatePayload({ payload, customer, items }) {
  return {
    customerId: customer._id,
    source: payload.source || "instagram",
    items,
    subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0),
    deliveryPrice:
      payload.deliveryPrice !== undefined && payload.deliveryPrice !== null
        ? Number(payload.deliveryPrice)
        : null,
    currency: payload.currency || "AZN",
    deliveryMethod: payload.deliveryMethod || "yango_manual",
    deliveryAddress: normalizeAddress(payload.deliveryAddress),
    customerNote: payload.customerNote || "",
    adminNote: payload.adminNote || "",
    status: payload.status || "new",
    paymentStatus: "cash_on_delivery",
    conversationId: payload.conversationId || null
  };
}

function assertFound(value, message) {
  if (!value) throw new AppError(message, 404);
}

module.exports = {
  applyCustomerData,
  assertFound,
  buildCustomerCreatePayload,
  buildCustomerIdentityConditions,
  buildOrderCreatePayload,
  buildOrderItem,
  ensureOrderItems,
  ensureObjectId,
  normalizeOrderStatus,
  normalizeOrderFilters
};

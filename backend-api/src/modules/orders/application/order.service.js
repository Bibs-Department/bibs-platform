const {
  countOrders,
  createCustomer,
  createOrder: createOrderRecord,
  findCustomerById,
  findCustomerByIdentity,
  findOrderById,
  findOrderByIdForSummary,
  findOrders,
  findProductById,
  findProductBySlug,
  saveCustomer,
  updateOrderStatusById
} = require("../infrastructure/order.repository");
const {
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
} = require("../domain/order.domain");

function getPagination(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

async function listOrders(query = {}) {
  const { page, limit, skip } = getPagination(query);
  const filters = normalizeOrderFilters(query);
  const [items, total] = await Promise.all([
    findOrders(filters, { skip, limit, sort: { createdAt: -1 } }),
    countOrders(filters)
  ]);
  return { ok: true, items, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
}

async function getOrderById(id) {
  ensureObjectId(id, "order id");
  const order = await findOrderById(id);
  assertFound(order, "Order not found");
  return { ok: true, item: order };
}

async function resolveCustomerForOrder(payload = {}) {
  if (payload.customerId) {
    ensureObjectId(payload.customerId, "customer id");
    const existingCustomer = await findCustomerById(payload.customerId);
    assertFound(existingCustomer, "Customer not found");
    return existingCustomer;
  }

  let customer = await findCustomerByIdentity(buildCustomerIdentityConditions(payload.customer || {}));
  if (customer) {
    applyCustomerData(customer, payload);
    await saveCustomer(customer);
    return customer;
  }

  return createCustomer(buildCustomerCreatePayload(payload));
}

async function buildOrderItems(items = []) {
  ensureOrderItems(items);
  const normalizedItems = [];
  for (const item of items) {
    let productDoc = null;
    if (item.productId) {
      ensureObjectId(item.productId, "product id");
      productDoc = await findProductById(item.productId);
    } else if (item.slug) {
      productDoc = await findProductBySlug(String(item.slug).trim().toLowerCase());
    }
    normalizedItems.push(buildOrderItem(item, productDoc));
  }
  return normalizedItems;
}

async function createOrder(payload = {}) {
  const customer = await resolveCustomerForOrder(payload);
  const items = await buildOrderItems(payload.items);
  const order = await createOrderRecord(buildOrderCreatePayload({ payload, customer, items }));
  const populatedOrder = await findOrderByIdForSummary(order._id);
  return { ok: true, item: populatedOrder, message: "Order request created successfully" };
}

async function updateOrderStatus(id, status) {
  ensureObjectId(id, "order id");
  const order = await updateOrderStatusById(id, normalizeOrderStatus(status));
  assertFound(order, "Order not found");
  return { ok: true, item: order, message: "Order status updated successfully" };
}

module.exports = {
  createOrder,
  getOrderById,
  listOrders,
  updateOrderStatus
};

const {
  countCustomers,
  createCustomer: createCustomerRecord,
  findCustomerById,
  findCustomers,
  findRecentOrdersByCustomerId
} = require("../infrastructure/customer.repository");
const {
  assertCustomerFound,
  buildCustomerFilters,
  ensureObjectId,
  normalizeCustomerPayload
} = require("../domain/customer.domain");

function getPagination(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

async function listCustomers(query = {}) {
  const { page, limit, skip } = getPagination(query);
  const filters = buildCustomerFilters(query);
  const [items, total] = await Promise.all([
    findCustomers(filters, { skip, limit, sort: { createdAt: -1 } }),
    countCustomers(filters)
  ]);

  return {
    ok: true,
    items,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 }
  };
}

async function getCustomerById(id) {
  ensureObjectId(id, "customer id");
  const customer = await findCustomerById(id);
  assertCustomerFound(customer);
  const recentOrders = await findRecentOrdersByCustomerId(id, 10);

  return {
    ok: true,
    item: customer,
    related: { recentOrders }
  };
}

async function createCustomer(payload = {}) {
  const customer = await createCustomerRecord(normalizeCustomerPayload(payload));

  return {
    ok: true,
    item: customer,
    message: "Customer created successfully"
  };
}

module.exports = {
  createCustomer,
  getCustomerById,
  listCustomers
};

const Customer = require("./customer.model");
const Order = require("../../orders/infrastructure/order.model");

function findCustomers(filters, { skip, limit, sort } = {}) {
  return Customer.find(filters).sort(sort || { createdAt: -1 }).skip(skip || 0).limit(limit || 12);
}

function countCustomers(filters) {
  return Customer.countDocuments(filters);
}

function findCustomerById(id) {
  return Customer.findById(id);
}

function findRecentOrdersByCustomerId(customerId, limit = 10) {
  return Order.find({ customerId }).sort({ createdAt: -1 }).limit(limit);
}

function createCustomer(payload) {
  return Customer.create(payload);
}

function findCustomerByIdentity(conditions) {
  if (!conditions.length) return null;
  return Customer.findOne({ $or: conditions });
}

module.exports = {
  countCustomers,
  createCustomer,
  findCustomerById,
  findCustomerByIdentity,
  findCustomers,
  findRecentOrdersByCustomerId
};

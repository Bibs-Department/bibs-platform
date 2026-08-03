const Customer = require("../../customers/infrastructure/customer.model");
const Order = require("./order.model");
const Product = require("../../products/infrastructure/product.model");

function findOrders(filters, { skip, limit, sort } = {}) {
  return Order.find(filters)
    .populate("customerId", "fullName phone instagramUsername")
    .sort(sort || { createdAt: -1 })
    .skip(skip || 0)
    .limit(limit || 12);
}

function countOrders(filters) {
  return Order.countDocuments(filters);
}

function findOrderById(id) {
  return Order.findById(id).populate(
    "customerId",
    "fullName phone instagramUsername defaultAddress"
  );
}

function updateOrderStatusById(id, status) {
  return Order.findByIdAndUpdate(id, { status }, { new: true, runValidators: true }).populate(
    "customerId",
    "fullName phone instagramUsername"
  );
}

function createOrder(payload) {
  return Order.create(payload);
}

function findOrderByIdForSummary(id) {
  return Order.findById(id).populate("customerId", "fullName phone instagramUsername");
}

function findCustomerById(id) {
  return Customer.findById(id);
}

function findCustomerByIdentity(conditions) {
  if (!conditions.length) return null;
  return Customer.findOne({ $or: conditions });
}

function createCustomer(payload) {
  return Customer.create(payload);
}

function saveCustomer(customer) {
  return customer.save();
}

function findProductById(id) {
  return Product.findById(id);
}

function findProductBySlug(slug) {
  return Product.findOne({ slug });
}

module.exports = {
  countOrders,
  createCustomer,
  createOrder,
  findCustomerById,
  findCustomerByIdentity,
  findOrderById,
  findOrderByIdForSummary,
  findOrders,
  findProductById,
  findProductBySlug,
  saveCustomer,
  updateOrderStatusById
};

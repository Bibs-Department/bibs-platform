const Conversation = require("./conversation.model");
const Customer = require("../../customers/infrastructure/customer.model");
const Handoff = require("../../handoffs/infrastructure/handoff.model");

function findCustomerByIdentity(conditions) {
  if (!conditions.length) return null;
  return Customer.findOne({ $or: conditions });
}

function createCustomer(payload) {
  return Customer.create(payload);
}

function saveDocument(document) {
  return document.save();
}

function findConversations(filters, { skip, limit, sort } = {}) {
  return Conversation.find(filters)
    .populate("customerId", "fullName phone instagramUsername")
    .sort(sort || { lastMessageAt: -1 })
    .skip(skip || 0)
    .limit(limit || 12);
}

function countConversations(filters) {
  return Conversation.countDocuments(filters);
}

function findConversationById(id) {
  return Conversation.findById(id)
    .populate("customerId", "fullName phone instagramUsername defaultAddress")
    .populate("lastMatchedProductIds", "name slug websiteUrl");
}

function findConversationByThread({ customerId, instagramThreadId }) {
  return Conversation.findOne({ customerId, channel: "instagram", instagramThreadId });
}

function createConversation(payload) {
  return Conversation.create(payload);
}

function findOpenHandoffByConversationId(conversationId) {
  return Handoff.findOne({ conversationId, status: { $in: ["open", "in_progress"] } });
}

function findConversationForBuyIntent(id) {
  return Conversation.findById(id).populate("customerId", "fullName phone instagramUsername");
}

function findConversationForResponse(id) {
  return Conversation.findById(id)
    .populate("customerId", "fullName phone instagramUsername defaultAddress")
    .populate("lastMatchedProductIds", "name slug websiteUrl");
}

function findConversationForWebhookResponse(id) {
  return Conversation.findById(id)
    .populate("customerId", "fullName phone instagramUsername preferredLanguage")
    .populate("lastMatchedProductIds", "name slug websiteUrl");
}

module.exports = {
  countConversations,
  createConversation,
  createCustomer,
  findConversationById,
  findConversationByThread,
  findConversationForBuyIntent,
  findConversationForResponse,
  findConversationForWebhookResponse,
  findConversations,
  findCustomerByIdentity,
  findOpenHandoffByConversationId,
  saveDocument
};

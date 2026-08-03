const Conversation = require("../../conversations/infrastructure/conversation.model");
const Handoff = require("./handoff.model");

function findHandoffs(filters, { skip, limit, sort } = {}) {
  return Handoff.find(filters)
    .populate("customerId", "fullName phone instagramUsername")
    .populate("conversationId", "status needsHandoff lastMessageAt")
    .sort(sort || { createdAt: -1 })
    .skip(skip || 0)
    .limit(limit || 12);
}

function countHandoffs(filters) {
  return Handoff.countDocuments(filters);
}

function createHandoff(payload) {
  return Handoff.create(payload);
}

function findHandoffById(id) {
  return Handoff.findById(id);
}

function findPopulatedHandoffById(id) {
  return Handoff.findById(id)
    .populate("customerId", "fullName phone instagramUsername")
    .populate("conversationId", "status needsHandoff lastMessageAt");
}

function findConversationById(id) {
  return Conversation.findById(id);
}

function saveDocument(document) {
  return document.save();
}

module.exports = {
  countHandoffs,
  createHandoff,
  findConversationById,
  findHandoffById,
  findHandoffs,
  findPopulatedHandoffById,
  saveDocument
};

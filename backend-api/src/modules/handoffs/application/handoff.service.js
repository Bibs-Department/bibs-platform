const { notifyHandoffCreated } = require("../../../integrations/telegram/telegram.client");
const {
  countHandoffs,
  createHandoff: createHandoffRecord,
  findConversationById,
  findHandoffById,
  findHandoffs,
  findPopulatedHandoffById,
  saveDocument
} = require("../infrastructure/handoff.repository");
const {
  applyHandoffUpdate,
  assertFound,
  buildHandoffFilters,
  ensureObjectId,
  isResolvedStatus,
  markConversationHandoff,
  markConversationResolved
} = require("../domain/handoff.domain");

function getPagination(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 100);
  return { page, limit, skip: (page - 1) * limit };
}

async function listHandoffs(query = {}) {
  const { page, limit, skip } = getPagination(query);
  const filters = buildHandoffFilters(query);
  const [items, total] = await Promise.all([
    findHandoffs(filters, { skip, limit, sort: { createdAt: -1 } }),
    countHandoffs(filters)
  ]);
  return { ok: true, items, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 } };
}

async function createHandoff(payload = {}) {
  ensureObjectId(payload.customerId, "customer id");
  ensureObjectId(payload.conversationId, "conversation id");

  const conversation = await findConversationById(payload.conversationId);
  assertFound(conversation, "Conversation not found");

  const handoff = await createHandoffRecord({
    customerId: payload.customerId,
    conversationId: payload.conversationId,
    reason: payload.reason,
    status: payload.status || "open",
    priority: payload.priority || "medium",
    summary: payload.summary || ""
  });

  markConversationHandoff(conversation);
  await saveDocument(conversation);

  const populatedHandoff = await findPopulatedHandoffById(handoff._id);
  try {
    await notifyHandoffCreated(populatedHandoff);
  } catch (error) {
    console.warn("Telegram handoff alert failed:", error.message);
  }

  return { ok: true, item: populatedHandoff, message: "Handoff created successfully" };
}

async function updateHandoff(id, payload = {}) {
  ensureObjectId(id, "handoff id");
  const handoff = await findHandoffById(id);
  assertFound(handoff, "Handoff not found");

  applyHandoffUpdate(handoff, payload);
  await saveDocument(handoff);

  if (isResolvedStatus(handoff.status)) {
    const conversation = await findConversationById(handoff.conversationId);
    if (conversation) {
      markConversationResolved(conversation);
      await saveDocument(conversation);
    }
  }

  const populatedHandoff = await findPopulatedHandoffById(handoff._id);
  return { ok: true, item: populatedHandoff, message: "Handoff updated successfully" };
}

module.exports = {
  createHandoff,
  listHandoffs,
  updateHandoff
};

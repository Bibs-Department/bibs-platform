const {
  addManualReply,
  getConversationById,
  listConversations,
  markConversationBuyIntent,
  processInstagramWebhook,
  verifyInstagramWebhook
} = require("../application/conversation.service");

async function verifyInstagramWebhookController(req, res, next) {
  try {
    const challenge = await verifyInstagramWebhook(req.query);
    res.status(200).send(challenge);
  } catch (error) {
    next(error);
  }
}

async function processInstagramWebhookController(req, res, next) {
  try {
    const result = await processInstagramWebhook(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function listConversationsController(req, res, next) {
  try {
    const result = await listConversations(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getConversationByIdController(req, res, next) {
  try {
    const result = await getConversationById(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function addManualReplyController(req, res, next) {
  try {
    const result = await addManualReply(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function markConversationBuyIntentController(req, res, next) {
  try {
    const result = await markConversationBuyIntent(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addManualReplyController,
  getConversationByIdController,
  listConversationsController,
  markConversationBuyIntentController,
  processInstagramWebhookController,
  verifyInstagramWebhookController
};

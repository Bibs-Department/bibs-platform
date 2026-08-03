const express = require("express");

const {
  addManualReplyController,
  getConversationByIdController,
  listConversationsController,
  markConversationBuyIntentController,
  processInstagramWebhookController,
  verifyInstagramWebhookController
} = require("./conversation.controller");
const {
  validateBuyIntentPayload,
  validateConversationReplyPayload,
  validateInstagramWebhookPayload
} = require("./conversation.validator");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");
const { requireMetaWebhookSignature } = require("../../../integrations/meta/meta-security.middleware");

const router = express.Router();

router.get("/instagram/webhook", asyncHandler(verifyInstagramWebhookController));
router.post(
  "/instagram/webhook",
  requireMetaWebhookSignature,
  validateInstagramWebhookPayload,
  asyncHandler(processInstagramWebhookController)
);
router.get("/", requireAdminAuth, asyncHandler(listConversationsController));
router.get("/:id", requireAdminAuth, asyncHandler(getConversationByIdController));
router.post("/:id/reply", requireAdminAuth, validateConversationReplyPayload, asyncHandler(addManualReplyController));
router.post("/:id/buy-intent", requireAdminAuth, validateBuyIntentPayload, asyncHandler(markConversationBuyIntentController));

module.exports = router;

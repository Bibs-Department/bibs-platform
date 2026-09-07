const { extractWebhookEvents, sendInstagramTextMessage, verifyInstagramWebhook: verifyWebhook } = require("../../../integrations/meta/meta.client");
const { notifyBuyIntentDetected, notifyCheckoutCompleted } = require("../../../integrations/telegram/telegram.client");
const { createHandoff } = require("../../handoffs/application/handoff.service");
const { buildInstagramAutoReply, resolveLocale, buildCheckoutReply, buildNextCheckoutStep } = require("./instagram-reply.service");
const {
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
} = require("../infrastructure/conversation.repository");
const {
  claimWebhookEvent,
  markWebhookEventFailed,
  markWebhookEventProcessed
} = require("../infrastructure/webhook-event.repository");
const {
  assertFound,
  buildConversationFilters,
  buildCustomerIdentityFromWebhook,
  ensureObjectId,
  normalizeMessage
} = require("../domain/conversation.domain");
const { AppError } = require("../../../shared/errors/app-error");

async function findOrCreateCustomerFromWebhook(payload = {}) {
  const { instagramUserId, instagramUsername, lookupConditions } =
    buildCustomerIdentityFromWebhook(payload);
  const preferredLanguage =
    payload.preferredLanguage || payload.language
      ? String(payload.preferredLanguage || payload.language).trim().toLowerCase()
      : "";

  let customer = await findCustomerByIdentity(lookupConditions);

  if (!customer) {
    customer = await createCustomer({
      fullName: payload.customerName || "",
      phone: payload.phone || "",
      instagramUserId: instagramUserId || null,
      instagramUsername,
      source: "instagram",
      preferredLanguage: ["az", "ru", "en"].includes(preferredLanguage)
        ? preferredLanguage
        : "az"
    });
  } else {
    if (payload.customerName) {
      customer.fullName = payload.customerName;
    }

    if (payload.phone) {
      customer.phone = payload.phone;
    }

    if (instagramUsername) {
      customer.instagramUsername = instagramUsername;
    }

    if (["az", "ru", "en"].includes(preferredLanguage)) {
      customer.preferredLanguage = preferredLanguage;
    }

    customer.lastConversationAt = new Date();
    await saveDocument(customer);
  }

  return customer;
}

async function listConversations(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 100);
  const skip = (page - 1) * limit;
  const filters = buildConversationFilters(query);

  const [items, total] = await Promise.all([
    findConversations(filters, { skip, limit, sort: { lastMessageAt: -1 } }),
    countConversations(filters)
  ]);

  return {
    ok: true,
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1
    }
  };
}

async function getConversationById(id) {
  ensureObjectId(id, "conversation id");

  const conversation = await findConversationById(id);
  assertFound(conversation, "Conversation not found");

  return {
    ok: true,
    item: conversation
  };
}

async function processInstagramWebhook(payload = {}) {
  let events = extractWebhookEvents(payload);

  // Test mode: only process messages from allowed users
  if (process.env.TEST_MODE === "true") {
    const allowed = (process.env.TEST_MODE_ALLOWED_USERS || "").split(",").map(s => s.trim()).filter(Boolean);
    events = events.filter(e => {
      if (allowed.includes(e.instagramUsername) || allowed.includes(e.instagramUserId)) {
        return true;
      }
      console.log(`[TEST MODE] Ignored message from ${e.instagramUsername || e.instagramUserId}`);
      return false;
    });
    if (events.length === 0) {
      return { ok: true, items: [], message: "Test mode: message from non-allowed user ignored" };
    }
  }

  if (!Array.isArray(events) || events.length === 0) {
    return { ok: true, items: [], message: "No supported message events in payload (read receipt or empty)" };
  }

  const processedItems = [];

  for (const event of events) {
    const webhookEventId = event.webhookEventId ? String(event.webhookEventId).trim() : "";
    const idempotencyKey = {
      provider: "meta",
      eventId: webhookEventId
    };

    if (!webhookEventId) {
      throw new AppError("Webhook event must include a stable event id", 400);
    }

    const claim = await claimWebhookEvent(idempotencyKey);

    if (!claim.claimed) {
      processedItems.push({
        webhookEventId,
        duplicate: true,
        status: claim.event?.status || "unknown",
        message: "Webhook event already processed or in progress"
      });
      continue;
    }

    try {
      const customer = await findOrCreateCustomerFromWebhook(event);
      const instagramThreadId = event.instagramThreadId ? String(event.instagramThreadId).trim() : "";

      if (!instagramThreadId) {
        throw new AppError("Webhook payload must include instagramThreadId", 400);
      }

      let conversation = await findConversationByThread({
        customerId: customer._id,
        instagramThreadId
      });

      const incomingMessage = normalizeMessage({
        sender: "customer",
        type: event.type || (event.imageUrl ? "image" : "text"),
        text: event.text || "",
        imageUrl: event.imageUrl || "",
        aiConfidence: event.aiConfidence
      });

      if (!conversation) {
        conversation = await createConversation({
          customerId: customer._id,
          channel: "instagram",
          instagramThreadId,
          status: "open",
          needsHandoff: false,
          lastMessageAt: incomingMessage.createdAt,
          messages: [incomingMessage],
          lastAiIntent: event.aiIntent || ""
        });
      } else {
        conversation.messages.push(incomingMessage);
        conversation.lastMessageAt = incomingMessage.createdAt;

        if (event.aiIntent) {
          conversation.lastAiIntent = event.aiIntent;
        }

        await saveDocument(conversation);
      }

      customer.lastConversationAt = incomingMessage.createdAt;
      if (!customer.preferredLanguage && event.preferredLanguage) {
        customer.preferredLanguage = resolveLocale(event.preferredLanguage);
      }
      await saveDocument(customer);

      let replyPlan;
    
      // Check if we are currently in a checkout flow
      if (conversation.checkoutStep !== "none" && conversation.checkoutStep !== "completed") {
        const nextStep = buildNextCheckoutStep(conversation.checkoutStep);
        const replyText = buildCheckoutReply(nextStep, customer.preferredLanguage);
      
        // Save data from current step before moving to next
        if (conversation.checkoutStep === "collecting_name") conversation.checkoutData.fullName = event.text;
        if (conversation.checkoutStep === "collecting_phone") conversation.checkoutData.phone = event.text;
        if (conversation.checkoutStep === "collecting_address") conversation.checkoutData.address = event.text;
      
        conversation.checkoutStep = nextStep;
        await saveDocument(conversation);
      
        if (nextStep === "confirming_order") {
          try {
            await notifyCheckoutCompleted(conversation);
          } catch (error) {
            console.warn("Telegram checkout notification failed:", error.message);
          }
        }
      
        replyPlan = {
          replyText,
          aiConfidence: 1.0,
          shouldCreateHandoff: nextStep === "confirming_order",
          matchedProductIds: conversation.lastMatchedProductIds,
          buyIntentDetected: false // Already detected
        };
      } else {
        replyPlan = await buildInstagramAutoReply({
          text: incomingMessage.text,
          type: incomingMessage.type,
          locale: customer.preferredLanguage,
          imageUrl: incomingMessage.imageUrl
        });

        // Start checkout flow if buy intent is high and we are in stock
        if (replyPlan.buyIntentDetected && replyPlan.aiConfidence > 0.8 && conversation.checkoutStep === "none") {
          conversation.checkoutStep = "collecting_name";
          // Append the "ask name" part to the current reply
          const checkoutStartText = buildCheckoutReply("collecting_name", customer.preferredLanguage);
          replyPlan.replyText = `${replyPlan.replyText}\n\n${checkoutStartText}`;
        }
      }

      let sendResult = {
        ok: false,
        skipped: true,
        reason: "Bot reply not attempted"
      };

      if (replyPlan.replyText) {
        const botMessage = normalizeMessage({
          sender: "bot",
          type: "text",
          text: replyPlan.replyText,
          matchedProductIds: replyPlan.matchedProductIds,
          aiConfidence: replyPlan.aiConfidence
        });

        conversation.messages.push(botMessage);
        conversation.lastMessageAt = botMessage.createdAt;
        conversation.lastAiConfidence = replyPlan.aiConfidence;
        conversation.lastMatchedProductIds = replyPlan.matchedProductIds;
        conversation.lastAiIntent = replyPlan.buyIntentDetected ? "buy_intent" : "product_match";
        await saveDocument(conversation);

        try {
          sendResult = await sendInstagramTextMessage({
            recipientId: event.instagramUserId,
            text: replyPlan.replyText
          });
        } catch (error) {
          console.warn("Meta send message failed:", error.message);
          sendResult = {
            ok: false,
            skipped: false,
            reason: error.message
          };
        }
      }

      if (replyPlan.shouldCreateHandoff) {
        const existingOpenHandoff = await findOpenHandoffByConversationId(conversation._id);

        if (!existingOpenHandoff) {
          await createHandoff({
            customerId: customer._id,
            conversationId: conversation._id,
            reason: replyPlan.handoffReason || "manual_followup",
            priority: "high",
            summary: replyPlan.handoffSummary || replyPlan.replyText || "Instagram handoff required"
          });
        }
      }

      if (replyPlan.buyIntentDetected) {
        await markConversationBuyIntent(conversation._id, {
          summary: replyPlan.buyIntentSummary,
          productIds: replyPlan.matchedProductIds,
          productLinks: replyPlan.productLinks
        });
      }

      const updatedConversation = await findConversationForWebhookResponse(conversation._id);

      await markWebhookEventProcessed(idempotencyKey);

      processedItems.push({
        webhookEventId,
        duplicate: false,
        conversation: updatedConversation,
        reply: {
          text: replyPlan.replyText,
          aiConfidence: replyPlan.aiConfidence,
          matchedProductIds: replyPlan.matchedProductIds,
          productLinks: replyPlan.productLinks,
          handoffCreated: replyPlan.shouldCreateHandoff,
          buyIntentDetected: replyPlan.buyIntentDetected
        },
        delivery: sendResult
      });
    } catch (error) {
      await markWebhookEventFailed({
        ...idempotencyKey,
        error
      });
      throw error;
    }
  }

  return {
    ok: true,
    items: processedItems,
    message: "Instagram webhook processed successfully"
  };
}

async function verifyInstagramWebhook(query = {}) {
  return verifyWebhook(query);
}

async function addManualReply(conversationId, payload = {}) {
  ensureObjectId(conversationId, "conversation id");

  const conversation = await findConversationForResponse(conversationId);
  assertFound(conversation, "Conversation not found");

  const replyMessage = normalizeMessage({
    sender: payload.sender || "admin",
    type: payload.type || "text",
    text: payload.text || "",
    imageUrl: payload.imageUrl || "",
    matchedProductIds: payload.matchedProductIds || [],
    aiConfidence: payload.aiConfidence
  });

  conversation.messages.push(replyMessage);
  conversation.lastMessageAt = replyMessage.createdAt;

  if (payload.markResolved === true) {
    conversation.needsHandoff = false;
    conversation.status = "resolved";
  }

  await saveDocument(conversation);

  return {
    ok: true,
    item: conversation,
    message: "Manual reply saved successfully"
  };
}

async function markConversationBuyIntent(conversationId, payload = {}) {
  ensureObjectId(conversationId, "conversation id");

  const conversation = await findConversationForBuyIntent(conversationId);
  assertFound(conversation, "Conversation not found");

  const detectedAt = new Date();
  conversation.buyIntentDetectedAt = detectedAt;
  conversation.buyIntentSummary = payload.summary ? String(payload.summary).trim() : "";
  conversation.buyIntentStatus = payload.markHandled === true ? "handled" : "detected";

  if (Array.isArray(payload.productIds) && payload.productIds.length > 0) {
    conversation.lastMatchedProductIds = payload.productIds;
  }

  await saveDocument(conversation);

  let telegramResult = {
    ok: false,
    skipped: true,
    reason: "Telegram not attempted yet"
  };

  if (payload.markHandled !== true) {
    try {
      telegramResult = await notifyBuyIntentDetected(conversation, {
        summary: conversation.buyIntentSummary,
        productLinks: payload.productLinks
      });

      if (telegramResult.ok) {
        conversation.buyIntentStatus = "father_notified";
        conversation.fatherNotifiedAt = new Date();
        await saveDocument(conversation);
      }
    } catch (error) {
      console.warn("Telegram buy intent alert failed:", error.message);
      telegramResult = {
        ok: false,
        skipped: false,
        reason: error.message
      };
    }
  }

  const updatedConversation = await findConversationForResponse(conversationId);

  return {
    ok: true,
    item: updatedConversation,
    telegram: telegramResult,
    message:
      payload.markHandled === true
        ? "Buy intent handled manually"
        : "Buy intent marked and father notification processed"
  };
}

module.exports = {
  addManualReply,
  getConversationById,
  listConversations,
  markConversationBuyIntent,
  processInstagramWebhook,
  verifyInstagramWebhook
};

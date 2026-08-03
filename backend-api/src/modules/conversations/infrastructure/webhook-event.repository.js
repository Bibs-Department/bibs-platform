const WebhookEvent = require("./webhook-event.model");

function isDuplicateKeyError(error) {
  return error && error.code === 11000;
}

async function claimWebhookEvent({ provider, eventId }) {
  try {
    const event = await WebhookEvent.create({
      provider,
      eventId,
      status: "processing"
    });

    return {
      claimed: true,
      event,
      duplicate: false
    };
  } catch (error) {
    if (!isDuplicateKeyError(error)) {
      throw error;
    }

    const existing = await WebhookEvent.findOne({ provider, eventId });

    if (!existing || existing.status !== "failed") {
      return {
        claimed: false,
        event: existing,
        duplicate: true
      };
    }

    const retried = await WebhookEvent.findOneAndUpdate(
      { provider, eventId, status: "failed" },
      {
        $set: {
          status: "processing",
          lastError: "",
          processedAt: null
        },
        $inc: {
          attempts: 1
        }
      },
      { new: true }
    );

    return {
      claimed: Boolean(retried),
      event: retried || existing,
      duplicate: true,
      retry: Boolean(retried)
    };
  }
}

function markWebhookEventProcessed({ provider, eventId }) {
  return WebhookEvent.updateOne(
    { provider, eventId },
    {
      $set: {
        status: "processed",
        processedAt: new Date(),
        lastError: ""
      }
    }
  );
}

function markWebhookEventFailed({ provider, eventId, error }) {
  return WebhookEvent.updateOne(
    { provider, eventId },
    {
      $set: {
        status: "failed",
        lastError: String(error?.message || error || "Webhook processing failed").slice(0, 1000)
      }
    }
  );
}

module.exports = {
  claimWebhookEvent,
  markWebhookEventFailed,
  markWebhookEventProcessed
};

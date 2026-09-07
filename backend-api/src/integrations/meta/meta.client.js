const crypto = require("crypto");

const META_API_BASE_URL = "https://graph.facebook.com";

function getMetaClient() {
  const apiBaseUrl = process.env.META_API_BASE_URL || META_API_BASE_URL;
  const apiVersion = process.env.META_API_VERSION || "v22.0";

  return {
    provider: "meta",
    enabled: process.env.META_ENABLED !== "false",
    configured: Boolean(process.env.META_PAGE_ACCESS_TOKEN),
    apiBaseUrl,
    apiVersion,
    verifyToken: process.env.INSTAGRAM_VERIFY_TOKEN || "",
    messagesApiUrl:
      process.env.META_MESSAGES_API_URL || `${apiBaseUrl}/${apiVersion}/me/messages`
  };
}

function isMetaWebhookPayload(payload = {}) {
  return Boolean(payload?.object && Array.isArray(payload?.entry));
}

function buildStableEventId(parts = []) {
  return crypto
    .createHash("sha256")
    .update(parts.map((part) => String(part || "")).join("|"))
    .digest("hex");
}

function normalizeDirectWebhookPayload(payload = {}) {
  const eventId =
    payload.webhookEventId ||
    payload.eventId ||
    buildStableEventId([
      "direct",
      payload.instagramThreadId,
      payload.instagramUserId,
      payload.instagramUsername,
      payload.text,
      payload.imageUrl,
      payload.timestamp
    ]);

  return [
    {
      webhookEventId: eventId,
      instagramThreadId: payload.instagramThreadId || payload.instagramUserId || payload.instagramUsername,
      instagramUserId: payload.instagramUserId || "",
      instagramUsername: payload.instagramUsername || "",
      customerName: payload.customerName || "",
      preferredLanguage: payload.preferredLanguage || payload.language || "",
      text: payload.text || "",
      imageUrl: payload.imageUrl || "",
      type: payload.type || (payload.imageUrl ? "image" : "text")
    }
  ];
}

function extractWebhookEvents(payload = {}) {
  // DEBUG: Log raw payload to file
  try {
    const fs = require("fs");
    const path = require("path");
    fs.appendFileSync(
      path.join(__dirname, "../../../webhook-debug.log"),
      JSON.stringify({ timestamp: new Date().toISOString(), payload }, null, 2) + "\n---\n"
    );
  } catch (_) {}

  if (!isMetaWebhookPayload(payload)) {
    return normalizeDirectWebhookPayload(payload);
  }

  const events = [];

  payload.entry.forEach((entry) => {
    const messagingEvents = Array.isArray(entry.messaging) ? entry.messaging : [];

    messagingEvents.forEach((event) => {
      const attachments = Array.isArray(event?.message?.attachments)
        ? event.message.attachments
        : [];
      const imageAttachment = attachments.find(
        (attachment) => attachment?.type === "image" && attachment?.payload?.url
      );

      const webhookEventId =
        event?.message?.mid ||
        event?.postback?.mid ||
        event?.delivery?.mids?.[0] ||
        buildStableEventId([
          "meta",
          entry?.id,
          event?.sender?.id,
          event?.recipient?.id,
          event?.timestamp,
          event?.message?.text,
          imageAttachment?.payload?.url
        ]);

      events.push({
        webhookEventId,
        instagramThreadId:
          event?.conversation?.id || event?.sender?.id || entry?.id || event?.message?.mid || "",
        instagramUserId: event?.sender?.id || "",
        instagramUsername: event?.sender?.username || "",
        customerName: event?.sender?.name || "",
        preferredLanguage: "",
        text: event?.message?.text || "",
        imageUrl: imageAttachment?.payload?.url || "",
        type: imageAttachment ? "image" : "text"
      });
    });
  });

  return events.filter(
    (event) => event.instagramThreadId && (event.text || event.imageUrl || event.instagramUserId)
  );
}

function verifyInstagramWebhook(query = {}) {
  const mode = query["hub.mode"];
  const token = query["hub.verify_token"];
  const challenge = query["hub.challenge"];
  const client = getMetaClient();

  if (mode !== "subscribe" || !challenge) {
    const error = new Error("Invalid webhook verification request");
    error.statusCode = 400;
    throw error;
  }

  if (!client.verifyToken || token !== client.verifyToken) {
    const error = new Error("Webhook verification token mismatch");
    error.statusCode = 403;
    throw error;
  }

  return String(challenge);
}

async function sendInstagramTextMessage({ recipientId, text }) {
  const client = getMetaClient();

  if (!client.enabled) {
    return {
      ok: false,
      skipped: true,
      reason: "Meta integration is disabled"
    };
  }

  if (!client.configured) {
    return {
      ok: false,
      skipped: true,
      reason: "Meta credentials are not configured"
    };
  }

  if (!recipientId || !String(text || "").trim()) {
    return {
      ok: false,
      skipped: true,
      reason: "Recipient id and text are required"
    };
  }

  const response = await fetch(client.messagesApiUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.META_PAGE_ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      recipient: { id: String(recipientId) },
      message: { text: String(text).trim() }
    })
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    const error = new Error(data?.error?.message || "Meta send message request failed");
    error.statusCode = response.status || 502;
    error.provider = "meta";
    throw error;
  }

  return {
    ok: true,
    provider: "meta",
    result: data
  };
}

function verifyMetaSignature({ signatureHeader, rawBody } = {}) {
  const appSecret = process.env.META_APP_SECRET;

  if (!appSecret) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        statusCode: 500,
        message: "META_APP_SECRET is not configured"
      };
    }

    return {
      ok: true,
      skipped: true,
      reason: "META_APP_SECRET is not configured outside production"
    };
  }

  if (!signatureHeader || !rawBody) {
    return {
      ok: false,
      statusCode: 401,
      message: "Missing Meta webhook signature"
    };
  }

  const [algorithm, receivedHash] = String(signatureHeader).split("=");

  if (algorithm !== "sha256" || !receivedHash) {
    return {
      ok: false,
      statusCode: 401,
      message: "Invalid Meta webhook signature format"
    };
  }

  const expectedHash = crypto
    .createHmac("sha256", appSecret)
    .update(rawBody)
    .digest("hex");

  const received = Buffer.from(receivedHash, "hex");
  const expected = Buffer.from(expectedHash, "hex");

  if (received.length !== expected.length || !crypto.timingSafeEqual(received, expected)) {
    return {
      ok: false,
      statusCode: 401,
      message: "Invalid Meta webhook signature"
    };
  }

  return {
    ok: true,
    skipped: false
  };
}

module.exports = {
  buildStableEventId,
  extractWebhookEvents,
  getMetaClient,
  isMetaWebhookPayload,
  sendInstagramTextMessage,
  verifyInstagramWebhook,
  verifyMetaSignature
};

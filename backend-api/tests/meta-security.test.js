const crypto = require("crypto");
const request = require("supertest");

const app = require("../src/app");
const {
  extractWebhookEvents,
  verifyMetaSignature
} = require("../src/integrations/meta/meta.client");

function signPayload(payload, secret) {
  const rawBody = Buffer.from(JSON.stringify(payload));
  const signature = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");

  return {
    rawBody,
    signatureHeader: `sha256=${signature}`
  };
}

describe("Meta webhook security", () => {
  const originalMetaAppSecret = process.env.META_APP_SECRET;

  afterEach(() => {
    process.env.META_APP_SECRET = originalMetaAppSecret;
  });

  test("accepts valid x-hub-signature-256 values", () => {
    process.env.META_APP_SECRET = "test-meta-secret";
    const payload = { object: "instagram", entry: [] };
    const signed = signPayload(payload, process.env.META_APP_SECRET);

    const result = verifyMetaSignature(signed);

    expect(result).toEqual({
      ok: true,
      skipped: false
    });
  });

  test("rejects invalid x-hub-signature-256 values", () => {
    process.env.META_APP_SECRET = "test-meta-secret";
    const payload = { object: "instagram", entry: [] };
    const signed = signPayload(payload, "wrong-secret");

    const result = verifyMetaSignature(signed);

    expect(result.ok).toBe(false);
    expect(result.statusCode).toBe(401);
  });

  test("rejects Meta webhook route requests with invalid signatures", async () => {
    process.env.META_APP_SECRET = "test-meta-secret";

    const payload = {
      object: "instagram",
      entry: [
        {
          id: "page-1",
          messaging: []
        }
      ]
    };

    const response = await request(app)
      .post("/api/conversations/instagram/webhook")
      .set("X-Hub-Signature-256", "sha256=bad")
      .send(payload);

    expect(response.status).toBe(401);
    expect(response.body.ok).toBe(false);
    expect(response.body.message).toBe("Invalid Meta webhook signature");
  });

  test("extracts stable webhook event ids from Meta message events", () => {
    const events = extractWebhookEvents({
      object: "instagram",
      entry: [
        {
          id: "page-1",
          messaging: [
            {
              sender: { id: "ig-user-1" },
              recipient: { id: "page-1" },
              timestamp: 123,
              message: {
                mid: "message-mid-1",
                text: "Salam"
              }
            }
          ]
        }
      ]
    });

    expect(events).toHaveLength(1);
    expect(events[0].webhookEventId).toBe("message-mid-1");
  });
});

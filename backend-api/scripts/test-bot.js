require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
const crypto = require("crypto");

async function simulateInstagramMessage(text) {
  const url = "http://localhost:5000/api/conversations/instagram/webhook";
  const appSecret = process.env.META_APP_SECRET;
  
  const payload = {
    object: "instagram",
    entry: [{
      id: "page_id_123",
      time: Date.now(),
      messaging: [{
        sender: { id: "test_customer_id" },
        recipient: { id: "page_id_123" },
        timestamp: Date.now(),
        message: {
          mid: "mid_" + Math.random().toString(36).substr(2, 9),
          text: text
        }
      }]
    }]
  };

  const rawBody = JSON.stringify(payload);
  const signature = "sha256=" + crypto
    .createHmac("sha256", appSecret)
    .update(rawBody)
    .digest("hex");

  console.log(`Sending message: "${text}" to ${url}...`);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Hub-Signature-256": signature
      },
      body: rawBody
    });

    const data = await response.json();
    console.log("Status:", response.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    console.log("\n✅ Test tamamlandı. İndi Telegram-a baxın!");
  } catch (error) {
    console.error("Test xətası:", error.message);
  }
}

// Testi başladırıq
const userText = process.argv[2] || "Salam, Bibs Blush renginde emzik var?";
simulateInstagramMessage(userText);

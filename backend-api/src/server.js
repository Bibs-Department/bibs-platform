require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
require("dotenv").config();

const app = require("./app");
const connectDatabase = require("./config/db");

const instagramBot = require("./integrations/instagram/instagram.client");

const PORT = process.env.PORT || 5000;

async function startServer() {
  const db = await connectDatabase();

  if (!db) {
    console.warn("[SERVER] Running without database. Bot and API features will be limited.");
  }

  const server = app.listen(PORT, () => {
    console.log(`[SERVER] backend-api listening on port ${PORT}`);

    // Start Instagram Puppeteer Bot ONLY if explicitly enabled
    // DISABLED for official account — use Meta Graph API webhook instead
    if (process.env.IG_BOT_ENABLED === "true") {
      try {
        instagramBot.startPolling();
        console.log("[SERVER] Instagram Puppeteer bot polling started");
      } catch (error) {
        console.warn(`[SERVER] Instagram bot failed to start: ${error.message}`);
      }
    } else {
      console.log("[SERVER] Instagram Puppeteer bot DISABLED — using Meta Graph API webhook only");
    }
  });

  // Graceful shutdown
  const shutdown = async (signal) => {
    console.log(`\n[SERVER] ${signal} received. Shutting down gracefully...`);

    server.close(() => {
      console.log("[SERVER] HTTP server closed");
    });

    try {
      await instagramBot.stopPolling?.();
      console.log("[SERVER] Instagram bot stopped");
    } catch (_) {}

    if (db) {
      const mongoose = require("mongoose");
      await mongoose.disconnect();
      console.log("[SERVER] MongoDB disconnected");
    }

    process.exit(0);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

startServer().catch((error) => {
  console.error("[SERVER] Failed to start backend-api", error);
  process.exit(1);
});

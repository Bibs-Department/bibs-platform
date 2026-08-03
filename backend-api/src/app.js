const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const healthRoutes = require("./modules/health/interface/health.routes");
const productRoutes = require("./modules/products/interface/product.routes");
const orderRoutes = require("./modules/orders/interface/order.routes");
const customerRoutes = require("./modules/customers/interface/customer.routes");
const conversationRoutes = require("./modules/conversations/interface/conversation.routes");
const handoffRoutes = require("./modules/handoffs/interface/handoff.routes");
const authRoutes = require("./modules/auth/interface/auth.routes");
const uploadRoutes = require("./modules/uploads/interface/upload.routes");
const { requestLogger } = require("./middleware/request-logger.middleware");
const {
  apiRateLimit,
  authRateLimit,
  webhookRateLimit
} = require("./middleware/rate-limit.middleware");
const notFoundMiddleware = require("./middleware/not-found.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const trustProxyHops = Number(process.env.TRUST_PROXY_HOPS || (isProduction ? 1 : 0));

if (trustProxyHops > 0) {
  app.set("trust proxy", trustProxyHops);
}

const ALLOWED_ORIGINS = [
  process.env.STORE_WEB_URL,
  process.env.ADMIN_WEB_URL,
  "http://localhost:3000",
  "http://localhost:3001"
].filter(Boolean);

app.use(helmet());
app.use(requestLogger);
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl)
      if (!origin) return callback(null, true);
      if (ALLOWED_ORIGINS.indexOf(origin) !== -1 || process.env.NODE_ENV === "development") {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true
  })
);
app.use(
  express.json({
    verify: (req, res, buf) => {
      req.rawBody = buf;
    }
  })
);
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "backend-api",
    message: "Bibs backend-api is running"
  });
});

app.use("/api/health", healthRoutes);
app.use("/api", apiRateLimit);
app.use("/api/auth", authRateLimit);
app.use("/api/conversations/instagram/webhook", webhookRateLimit);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/conversations", conversationRoutes);
app.use("/api/handoffs", handoffRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/uploads", uploadRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;

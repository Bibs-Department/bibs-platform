const CUSTOMER_SOURCES = ["instagram", "website", "admin"];
const CUSTOMER_LANGUAGES = ["az", "ru", "en"];

const PRODUCT_STOCK_STATUSES = ["in_stock", "out_of_stock", "preorder"];

const ORDER_SOURCES = ["instagram", "website", "admin"];
const ORDER_STATUSES = [
  "new",
  "contacted",
  "confirmed",
  "delivery_pending",
  "delivered",
  "cancelled"
];
const DELIVERY_METHODS = ["yango_manual", "pickup", "other"];

const HANDOFF_REASONS = [
  "low_confidence",
  "delivery_issue",
  "customer_complaint",
  "unknown_product",
  "manual_followup"
];
const HANDOFF_STATUSES = ["open", "in_progress", "resolved"];
const HANDOFF_PRIORITIES = ["low", "medium", "high"];

const MESSAGE_TYPES = ["text", "image", "link", "system"];
const MESSAGE_SENDERS = ["customer", "bot", "admin", "system"];

const BUY_INTENT_STATUSES = ["none", "detected", "father_notified", "handled"];
const CONVERSATION_STATUSES = ["open", "waiting_human", "resolved", "closed"];
const CONVERSATION_CHANNELS = ["instagram", "website", "whatsapp", "other"];

module.exports = {
  BUY_INTENT_STATUSES,
  CONVERSATION_CHANNELS,
  CONVERSATION_STATUSES,
  CUSTOMER_LANGUAGES,
  CUSTOMER_SOURCES,
  DELIVERY_METHODS,
  HANDOFF_PRIORITIES,
  HANDOFF_REASONS,
  HANDOFF_STATUSES,
  MESSAGE_SENDERS,
  MESSAGE_TYPES,
  ORDER_SOURCES,
  ORDER_STATUSES,
  PRODUCT_STOCK_STATUSES
};

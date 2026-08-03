const TELEGRAM_API_BASE_URL = "https://api.telegram.org";
const TELEGRAM_DICTIONARY = {
  az: {
    handoffTitle: "Bibs Handoff Alert",
    buyIntentTitle: "Bibs Buy Intent Alert",
    customer: "Customer",
    instagram: "Instagram",
    phone: "Phone",
    reason: "Reason",
    priority: "Priority",
    conversationStatus: "Conversation status",
    summary: "Summary",
    productLinks: "Product links",
    noSummary: "Summary provided yoxdur.",
    handoffFooter: "Zehmet olmasa Instagram-i acin ve musderi ile sohbeti el ile davam etdirin.",
    buyIntentFooter:
      "Musderi almaq isteyinde gorunur. Zehmet olmasa Instagram-i acin ve sohbeti ozunuz davam etdirin.",
    defaultBuyIntent: "Musderi almaq isteyini bildirib."
  },
  ru: {
    handoffTitle: "Bibs: передача диалога",
    buyIntentTitle: "Bibs: клиент готов купить",
    customer: "Клиент",
    instagram: "Instagram",
    phone: "Телефон",
    reason: "Причина",
    priority: "Приоритет",
    conversationStatus: "Статус диалога",
    summary: "Краткое описание",
    productLinks: "Ссылки на товары",
    noSummary: "Описание не указано.",
    handoffFooter: "Пожалуйста, откройте Instagram и продолжите диалог вручную.",
    buyIntentFooter:
      "Похоже, клиент готов купить. Пожалуйста, откройте Instagram и продолжите диалог вручную.",
    defaultBuyIntent: "Клиент готов купить."
  },
  en: {
    handoffTitle: "Bibs Handoff Alert",
    buyIntentTitle: "Bibs Buy Intent Alert",
    customer: "Customer",
    instagram: "Instagram",
    phone: "Phone",
    reason: "Reason",
    priority: "Priority",
    conversationStatus: "Conversation status",
    summary: "Summary",
    productLinks: "Product links",
    noSummary: "No summary provided.",
    handoffFooter: "Please open Instagram and continue the conversation manually.",
    buyIntentFooter:
      "Customer appears ready to buy. Please open Instagram and continue the conversation manually.",
    defaultBuyIntent: "Customer is ready to buy.",
    checkoutCompletedTitle: "✅ Bibs Order Completed",
    address: "Address"
  }
};

function resolveTelegramLocale(locale) {
  return ["az", "ru", "en"].includes(locale) ? locale : "az";
}

function getTelegramText(locale) {
  return TELEGRAM_DICTIONARY[resolveTelegramLocale(locale)];
}

function isTelegramConfigured() {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

function getTelegramClient() {
  return {
    provider: "telegram",
    enabled: process.env.TELEGRAM_ENABLED !== "false",
    configured: isTelegramConfigured(),
    chatId: process.env.TELEGRAM_CHAT_ID || "",
    apiBaseUrl: process.env.TELEGRAM_API_BASE_URL || TELEGRAM_API_BASE_URL
  };
}

async function sendTelegramMessage(text, options = {}) {
  const client = getTelegramClient();

  if (!client.enabled) {
    return {
      ok: false,
      skipped: true,
      reason: "Telegram integration is disabled"
    };
  }

  if (!client.configured) {
    return {
      ok: false,
      skipped: true,
      reason: "Telegram credentials are not configured"
    };
  }

  const payload = {
    chat_id: options.chatId || client.chatId,
    text: String(text || "").trim(),
    parse_mode: options.parseMode || "HTML",
    disable_web_page_preview: options.disableWebPagePreview ?? true
  };

  const response = await fetch(
    `${client.apiBaseUrl}/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    }
  );

  const data = await response.json();

  if (!response.ok || !data.ok) {
    const error = new Error(data.description || "Telegram sendMessage request failed");
    error.statusCode = response.status || 502;
    error.provider = "telegram";
    throw error;
  }

  return {
    ok: true,
    provider: "telegram",
    result: data.result
  };
}

function escapeTelegramHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildHandoffAlertMessage(handoff, options = {}) {
  const textSet = getTelegramText(
    options.locale || handoff?.customerId?.preferredLanguage || handoff?.locale
  );
  const customer = handoff?.customerId || {};
  const conversation = handoff?.conversationId || {};
  const customerName = escapeTelegramHtml(customer.fullName || "Unknown customer");
  const username = customer.instagramUsername
    ? `@${escapeTelegramHtml(customer.instagramUsername)}`
    : "not provided";
  const phone = customer.phone ? escapeTelegramHtml(customer.phone) : "not provided";
  const priority = escapeTelegramHtml(handoff?.priority || "medium");
  const reason = escapeTelegramHtml(handoff?.reason || "manual_followup");
  const summary = handoff?.summary ? escapeTelegramHtml(handoff.summary) : "No summary provided";
  const conversationStatus = escapeTelegramHtml(conversation.status || "waiting_human");

  return [
    `<b>${textSet.handoffTitle}</b>`,
    "",
    `<b>${textSet.customer}:</b> ${customerName}`,
    `<b>${textSet.instagram}:</b> ${username}`,
    `<b>${textSet.phone}:</b> ${phone}`,
    `<b>${textSet.reason}:</b> ${reason}`,
    `<b>${textSet.priority}:</b> ${priority}`,
    `<b>${textSet.conversationStatus}:</b> ${conversationStatus}`,
    "",
    `<b>${textSet.summary}:</b> ${summary || textSet.noSummary}`,
    "",
    textSet.handoffFooter
  ].join("\n");
}

function buildBuyIntentAlertMessage(conversation, options = {}) {
  const textSet = getTelegramText(
    options.locale || conversation?.customerId?.preferredLanguage || conversation?.locale
  );
  const customer = conversation?.customerId || {};
  const customerName = escapeTelegramHtml(customer.fullName || "Unknown customer");
  const username = customer.instagramUsername
    ? `@${escapeTelegramHtml(customer.instagramUsername)}`
    : "not provided";
  const phone = customer.phone ? escapeTelegramHtml(customer.phone) : "not provided";
  const summary = options.summary
    ? escapeTelegramHtml(options.summary)
    : escapeTelegramHtml(conversation?.buyIntentSummary || textSet.defaultBuyIntent);
  const productLinks = Array.isArray(options.productLinks)
    ? options.productLinks.filter(Boolean)
    : [];
  const productLines =
    productLinks.length > 0
      ? ["", `<b>${textSet.productLinks}:</b>`, ...productLinks.map((link) => escapeTelegramHtml(link))]
      : [];

  return [
    `<b>${textSet.buyIntentTitle}</b>`,
    "",
    `<b>${textSet.customer}:</b> ${customerName}`,
    `<b>${textSet.instagram}:</b> ${username}`,
    `<b>${textSet.phone}:</b> ${phone}`,
    `<b>${textSet.conversationStatus}:</b> ${escapeTelegramHtml(conversation?.status || "open")}`,
    "",
    `<b>${textSet.summary}:</b> ${summary}`,
    ...productLines,
    "",
    textSet.buyIntentFooter
  ].join("\n");
}

function buildCheckoutCompletedMessage(conversation) {
  const textSet = getTelegramText(conversation?.customerId?.preferredLanguage);
  const customer = conversation?.customerId || {};
  const checkoutData = conversation.checkoutData || {};
  
  const customerName = escapeTelegramHtml(checkoutData.fullName || customer.fullName || "Unknown");
  const username = customer.instagramUsername ? `@${escapeTelegramHtml(customer.instagramUsername)}` : "N/A";
  const phone = escapeTelegramHtml(checkoutData.phone || customer.phone || "N/A");
  const address = escapeTelegramHtml(checkoutData.address || "N/A");
  
  return [
    `<b>${textSet.checkoutCompletedTitle || "✅ Order Completed"}</b>`,
    "",
    `<b>${textSet.customer}:</b> ${customerName}`,
    `<b>${textSet.instagram}:</b> ${username}`,
    `<b>${textSet.phone}:</b> ${phone}`,
    `<b>${textSet.address || "Address"}:</b> ${address}`,
    "",
    `<b>Məhsullar:</b> ${escapeTelegramHtml(conversation.buyIntentSummary)}`,
    "",
    "<i>Sifariş bot tərəfindən tam rəsmiləşdirildi. Çatdırılmanı təşkil edə bilərsiniz.</i>"
  ].join("\n");
}

async function notifyCheckoutCompleted(conversation) {
  const message = buildCheckoutCompletedMessage(conversation);
  return sendTelegramMessage(message);
}

async function notifyHandoffCreated(handoff) {
  const message = buildHandoffAlertMessage(handoff);
  return sendTelegramMessage(message);
}

async function notifyBuyIntentDetected(conversation, options = {}) {
  const message = buildBuyIntentAlertMessage(conversation, options);
  return sendTelegramMessage(message);
}

module.exports = {
  buildBuyIntentAlertMessage,
  buildHandoffAlertMessage,
  getTelegramClient,
  isTelegramConfigured,
  notifyBuyIntentDetected,
  notifyHandoffCreated,
  notifyCheckoutCompleted,
  sendTelegramMessage
};

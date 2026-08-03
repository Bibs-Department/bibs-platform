const { searchProducts, listProducts } = require("../../products/application/product.service");
const { generateAiText, analyzeAiImage } = require("../../../integrations/ai/ai.provider");

const REPLY_COPY = {
  az: {
    clarify:
      "Salam! Size duzgun mehsulu tapa bilim deyə mehsulun adini, rengini, olcusunu ve ya ml melumatini biraz daha deqiq yazin.",
    inStockPrefix: "Beli, bu mehsul bizde var:",
    priceLabel: "Qiymet",
    linkLabel: "Link",
    alternativesLabel: "Oxsar variantlar",
    colorUnavailable:
      "Istediyiniz reng hazirda yoxdur. Amma size oxsar movcud variant gosterirem:",
    outOfStock:
      "Teessuf ki, istediyiniz mehsul hazirda stokda yoxdur. Amma size oxsar variantlar gosterə bilerem:",
    noMatch:
      "Mesaji aldim. Dəqiq mehsul uyğunluğunu indi tapa bilmədim. Komandamiz size Instagram-da el ile cavab verecek.",
    imageHandoff:
      "Sekli aldim. Sekil uzre deqiq yoxlama ucun komandamiz size Instagram-da el ile cavab verecek.",
    buyIntentSummary: "Musderi almaq ve ya sifaris vermek isteyini bildirdi.",
    checkout: {
      askName: "Sifarişi qəbul etmək üçün zəhmət olmasa ad və soyadınızı yazın.",
      askPhone: "Çox sağ olun. İndi isə əlaqə nömrənizi qeyd edin.",
      askAddress: "Təşəkkürlər. Son olaraq çatdırılma ünvanını yazın.",
      confirm: "Məlumatları aldım. Sifarişiniz qəbul edildi və tezliklə sizinlə əlaqə saxlanılacaq. Təşəkkür edirik!"
    }
  },
  ru: {
    clarify:
      "Zdravstvuyte! Chtoby ya tochno nashel nuzhnyy tovar, napishite nazvanie, cvet, razmer ili obem bolee tochno.",
    inStockPrefix: "Da, etot tovar u nas est:",
    priceLabel: "Cena",
    linkLabel: "Ssylka",
    alternativesLabel: "Pohozhie varianty",
    colorUnavailable:
      "Nuzhnogo cveta seychas net v nalichii. No ya mogu pokazat pohozhiy dostupnyy variant:",
    outOfStock:
      "K sozhaleniyu, etogo tovara seychas net v nalichii. No ya mogu pokazat pohozhie varianty:",
    noMatch:
      "Ya poluchil vashe soobshchenie. Seychas ne mogu nadezhno opredelit tovar. Nasha komanda otvetit vam v Instagram vruchnuyu.",
    imageHandoff:
      "Ya poluchil izobrazhenie. Dlya tochnoy proverki po kartinke nasha komanda otvetit vam v Instagram vruchnuyu.",
    buyIntentSummary: "Klient pokazal gotovnost kupit ili sdelat zakaz.",
    checkout: {
      askName: "Dlya oformleniya zakaza, pozhaluysta, napishite vashe imya i familiyu.",
      askPhone: "Spasibo. Teper, pozhaluysta, ukazhite vash nomer telefona.",
      askAddress: "Blagodaryu. I v zaklyuchenie, napishite adres dostavki.",
      confirm: "Dannye polucheny. Vash zakaz prinyat, i v blizhayshee vremya my s vami svyazhemsya. Spasibo!"
    }
  },
  en: {
    clarify:
      "Hello! To find the right product, please send a bit more detail like the product name, color, size, or ml amount.",
    inStockPrefix: "Yes, we have this product:",
    priceLabel: "Price",
    linkLabel: "Link",
    alternativesLabel: "Similar options",
    colorUnavailable:
      "The exact color you asked for is not available right now, but I can show you a similar available option:",
    outOfStock:
      "Unfortunately, this exact product is currently out of stock. But I can show you similar available options:",
    noMatch:
      "I received your message. I could not match the product confidently yet, so our team will reply to you manually on Instagram.",
    imageHandoff:
      "I received the image. For an accurate match from the picture, our team will reply to you manually on Instagram.",
    buyIntentSummary: "Customer showed buying or ordering intent.",
    checkout: {
      askName: "To process your order, please provide your full name.",
      askPhone: "Thank you. Now, please provide your contact phone number.",
      askAddress: "Thanks. Finally, please provide the delivery address.",
      confirm: "Details received. Your order has been placed, and we will contact you shortly. Thank you!"
    }
  }
};

const BUY_INTENT_PATTERNS = {
  az: [
    "almaq isteyirem",
    "sifaris vermek",
    "sifaris",
    "gonderin",
    "catdirilma",
    "almaq",
    "goturum"
  ],
  ru: [
    "khochu kupit",
    "zakazat",
    "dostavka",
    "beru",
    "kuplyu",
    "oformit zakaz"
  ],
  en: ["i want to buy", "buy", "order", "delivery", "i will take", "can i order"]
};

function resolveLocale(locale) {
  return ["az", "ru", "en"].includes(locale) ? locale : "az";
}

function getReplyCopy(locale) {
  return REPLY_COPY[resolveLocale(locale)];
}

function normalizeText(value = "") {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectLocaleFromText(text = "", fallback = "az") {
  const normalized = normalizeText(text);

  if (/[а-яё]/i.test(text)) {
    return "ru";
  }

  if (
    /\b(the|have|with|for|hello|need|want|order|price|link)\b/i.test(normalized)
  ) {
    return "en";
  }

  return resolveLocale(fallback);
}

function detectBuyIntent(text = "", locale = "az") {
  const normalized = normalizeText(text);
  const patterns = BUY_INTENT_PATTERNS[resolveLocale(locale)] || BUY_INTENT_PATTERNS.az;

  return patterns.some((pattern) => normalized.includes(pattern));
}

function formatPrice(product) {
  if (!product || product.price === undefined || product.price === null) {
    return "";
  }

  return `${product.price} ${product.currency || "AZN"}`;
}

function uniqueLinks(items = []) {
  const seen = new Set();
  const links = [];

  items.forEach((item) => {
    const link = item?.websiteUrl ? String(item.websiteUrl).trim() : "";

    if (!link || seen.has(link)) {
      return;
    }

    seen.add(link);
    links.push(link);
  });

  return links;
}

function detectRequestedColor(text = "") {
  const colorDictionary = [
    "sage",
    "ivory",
    "blush",
    "sand",
    "red",
    "blue",
    "pink",
    "green",
    "white",
    "black",
    "brown",
    "mustard",
    "cloud",
    "coral",
    "sky"
  ];
  const normalized = normalizeText(text);

  return colorDictionary.find((color) => normalized.split(" ").includes(color)) || "";
}

function productHasRequestedColor(product, requestedColor) {
  if (!requestedColor) {
    return true;
  }

  return Array.isArray(product?.colors) && product.colors.includes(requestedColor);
}

function buildInStockReply(primaryMatch, locale) {
  const copy = getReplyCopy(locale);

  return [
    copy.inStockPrefix,
    `${primaryMatch.name}`,
    `${copy.priceLabel}: ${formatPrice(primaryMatch)}`,
    `${copy.linkLabel}: ${primaryMatch.websiteUrl}`
  ].join("\n");
}

function buildOutOfStockReply(primaryMatch, alternatives, locale) {
  const copy = getReplyCopy(locale);
  const lines = [copy.outOfStock];

  alternatives.slice(0, 3).forEach((product) => {
    lines.push(
      `- ${product.name} | ${copy.priceLabel}: ${formatPrice(product)} | ${copy.linkLabel}: ${product.websiteUrl}`
    );
  });

  if (primaryMatch?.websiteUrl) {
    lines.push("");
    lines.push(`${copy.linkLabel}: ${primaryMatch.websiteUrl}`);
  }

  return lines.join("\n");
}

function buildColorMismatchReply(primaryMatch, alternatives, locale) {
  const copy = getReplyCopy(locale);
  const lines = [copy.colorUnavailable];
  const firstAlternative = [primaryMatch, ...alternatives].find((product) => Boolean(product));

  if (!firstAlternative) {
    return copy.noMatch;
  }

  lines.push(`${firstAlternative.name}`);
  lines.push(`${copy.priceLabel}: ${formatPrice(firstAlternative)}`);
  lines.push(`${copy.linkLabel}: ${firstAlternative.websiteUrl}`);

  if (alternatives.length > 0) {
    lines.push("");
    lines.push(`${copy.alternativesLabel}:`);

    alternatives.slice(0, 2).forEach((product) => {
      lines.push(`- ${product.name} | ${copy.linkLabel}: ${product.websiteUrl}`);
    });
  }

  return lines.join("\n");
}

function buildCheckoutReply(step, locale) {
  const copy = getReplyCopy(locale);
  switch (step) {
    case "collecting_name": return copy.checkout.askName;
    case "collecting_phone": return copy.checkout.askPhone;
    case "collecting_address": return copy.checkout.askAddress;
    case "confirming_order": return copy.checkout.confirm;
    default: return "";
  }
}

function buildNextCheckoutStep(currentStep, currentData = {}) {
  if (currentStep === "none") return "collecting_name";
  if (currentStep === "collecting_name") return "collecting_phone";
  if (currentStep === "collecting_phone") return "collecting_address";
  if (currentStep === "collecting_address") return "confirming_order";
  if (currentStep === "confirming_order") return "completed";
  return "none";
}

async function buildInstagramAutoReply({ text = "", type = "text", locale = "az" , imageUrl = "" } = {}) {
  const resolvedLocale = detectLocaleFromText(text, locale);
  const copy = getReplyCopy(resolvedLocale);

  if (type === "image" && imageUrl) {
    try {
      const { items: products } = await listProducts({ limit: 30 });
      const productContext = products.map(p => `${p.name} (Slug: ${p.slug}, Qiymət: ${formatPrice(p)})`).join("\n");
      
      const aiResponse = await analyzeAiImage(imageUrl, `
        Sənə bir uşaq məhsulu şəkli göndərilib. Aşağıdakı məhsul siyahısından bu şəklə ən çox uyğun gələni tap:
        ${productContext}
        
        Tələblər:
        1. Əgər məhsulu tapdınsa, adını və linkini qeyd et.
        2. Əgər tam əmin deyilsənsə, ən yaxın variantı təklif et.
        3. Dil: ${resolvedLocale}.
        4. Cavabın qısa və dostyana olsun.
      `);

      return {
        locale: resolvedLocale,
        replyText: aiResponse,
        aiConfidence: 0.8,
        shouldCreateHandoff: true, // Vision matches should still be reviewed by human for MVP
        handoffReason: "image_match",
        handoffSummary: `AI Vision matched product from image. Response: ${aiResponse}`,
        matchedProductIds: [], // Extracting IDs from AI text would require more logic, keeping simple for now
        productLinks: [],
        buyIntentDetected: false
      };
    } catch (error) {
      console.error("Gemini Vision failed:", error.message);
      return {
        locale: resolvedLocale,
        replyText: copy.imageHandoff,
        aiConfidence: 0.2,
        shouldCreateHandoff: true,
        handoffReason: "manual_followup",
        handoffSummary: copy.imageHandoff,
        matchedProductIds: [],
        productLinks: [],
        buyIntentDetected: false
      };
    }
  }

  if (!normalizeText(text) || normalizeText(text).split(" ").length < 2) {
    return {
      locale: resolvedLocale,
      replyText: copy.clarify,
      aiConfidence: 0.35,
      shouldCreateHandoff: false,
      matchedProductIds: [],
      productLinks: [],
      buyIntentDetected: false
    };
  }

  const searchResult = await searchProducts({ q: text, limit: 4 });
  const primaryMatch = searchResult.primaryMatch;
  const alternatives = Array.isArray(searchResult.alternatives) ? searchResult.alternatives : [];
  const matchedProducts = [primaryMatch, ...alternatives].filter(Boolean);
  const matchedProductIds = matchedProducts.map((item) => item._id).filter(Boolean);
  const productLinks = uniqueLinks(matchedProducts);
  const requestedColor = detectRequestedColor(text);

  if (!primaryMatch || (primaryMatch.matchScore || 0) < 20) {
    return {
      locale: resolvedLocale,
      replyText: copy.noMatch,
      aiConfidence: 0.2,
      shouldCreateHandoff: true,
      handoffReason: "unknown_product",
      handoffSummary: `${copy.noMatch} Query: ${text}`,
      matchedProductIds,
      productLinks,
      buyIntentDetected: detectBuyIntent(text, resolvedLocale)
    };
  }

  if (!productHasRequestedColor(primaryMatch, requestedColor)) {
    const colorMatchedAlternative = matchedProducts.find((product) =>
      productHasRequestedColor(product, requestedColor)
    );

    return {
      locale: resolvedLocale,
      replyText: buildColorMismatchReply(
        colorMatchedAlternative || primaryMatch,
        alternatives.filter((product) => product._id?.toString() !== primaryMatch._id?.toString()),
        resolvedLocale
      ),
      aiConfidence: colorMatchedAlternative ? 0.82 : 0.68,
      shouldCreateHandoff: false,
      matchedProductIds: [colorMatchedAlternative || primaryMatch]
        .filter(Boolean)
        .map((product) => product._id),
      productLinks: uniqueLinks([colorMatchedAlternative || primaryMatch].filter(Boolean)),
      buyIntentDetected: detectBuyIntent(text, resolvedLocale)
    };
  }

  if (primaryMatch.stockStatus !== "in_stock") {
    const outOfStockText = buildOutOfStockReply(primaryMatch, alternatives, resolvedLocale);
    
    try {
      const aiResponse = await generateAiText(`
        Müştəri bu məhsulu istəyir amma stokda yoxdur: ${primaryMatch.name}.
        Oxşar alternativlər: ${alternatives.map(a => a.name).join(", ")}.
        Dil: ${resolvedLocale}.
        Sənə verilən bu məlumatı istifadə edərək müştəriyə nəzakətli və qısa cavab yaz.
        Alternativlərin linklərini və qiymətlərini qeyd et: ${outOfStockText}
      `);
      return {
        locale: resolvedLocale,
        replyText: aiResponse || outOfStockText,
        aiConfidence: 0.85,
        shouldCreateHandoff: false,
        matchedProductIds,
        productLinks,
        buyIntentDetected: detectBuyIntent(text, resolvedLocale)
      };
    } catch (e) {
      return {
        locale: resolvedLocale,
        replyText: outOfStockText,
        aiConfidence: 0.75,
        shouldCreateHandoff: false,
        matchedProductIds,
        productLinks,
        buyIntentDetected: detectBuyIntent(text, resolvedLocale)
      };
    }
  }

  const inStockText = buildInStockReply(primaryMatch, resolvedLocale);
  
  try {
    const aiResponse = await generateAiText(`
      Müştəri sualı: "${text}"
      Tapılan məhsul: ${primaryMatch.name}, Qiymət: ${formatPrice(primaryMatch)}, Link: ${primaryMatch.websiteUrl}.
      Dil: ${resolvedLocale}.
      Müştəriyə qısa, dostyana və məhsul linkini ehtiva edən bir cavab yaz.
      Məlumata bu linki mütləq daxil et: ${primaryMatch.websiteUrl}
    `);
    return {
      locale: resolvedLocale,
      replyText: aiResponse || inStockText,
      aiConfidence: 0.95,
      shouldCreateHandoff: false,
      matchedProductIds: [primaryMatch._id],
      productLinks: uniqueLinks([primaryMatch]),
      buyIntentDetected: detectBuyIntent(text, resolvedLocale),
      buyIntentSummary: `${copy.buyIntentSummary} Product: ${primaryMatch.name}`
    };
  } catch (e) {
    return {
      locale: resolvedLocale,
      replyText: inStockText,
      aiConfidence: 0.92,
      shouldCreateHandoff: false,
      matchedProductIds: [primaryMatch._id],
      productLinks: uniqueLinks([primaryMatch]),
      buyIntentDetected: detectBuyIntent(text, resolvedLocale),
      buyIntentSummary: `${copy.buyIntentSummary} Product: ${primaryMatch.name}`
    };
  }
}

module.exports = {
  buildInstagramAutoReply,
  buildCheckoutReply,
  buildNextCheckoutStep,
  detectLocaleFromText,
  resolveLocale
};

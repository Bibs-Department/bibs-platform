const { AppError } = require("../../../shared/errors/app-error");

function toArray(value) {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeSearchText(value = "") {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeSearchText(value = "") {
  return normalizeSearchText(value)
    .split(" ")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildProductFilters(query = {}, options = {}) {
  const {
    q,
    category,
    productFamily,
    collection,
    color,
    material,
    inStock,
    minPrice,
    maxPrice,
    size,
    brand,
    tags,
    isActive
  } = query;

  const filters = {};

  filters.isActive = isActive !== undefined ? isActive === "true" : true;

  if (category) filters.category = String(category).trim().toLowerCase();
  if (productFamily) filters.productFamily = String(productFamily).trim().toLowerCase();
  if (collection) filters.productCollection = String(collection).trim().toLowerCase();
  if (color) filters.colors = String(color).trim().toLowerCase();
  if (material) filters.material = String(material).trim().toLowerCase();
  if (brand) filters.brand = new RegExp(String(brand).trim(), "i");

  const tagList = toArray(tags).map((tag) => tag.toLowerCase());
  if (tagList.length > 0) filters.tags = { $in: tagList };
  if (inStock === "true") filters.stockStatus = "in_stock";
  if (size) filters["size.value"] = Number(size);

  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.$gte = Number(minPrice);
    if (maxPrice) filters.price.$lte = Number(maxPrice);
  }

  if (q && options.includeSearch !== false) {
    const searchRegex = new RegExp(String(q).trim(), "i");
    filters.$or = [
      { name: searchRegex },
      { description: searchRegex },
      { brand: searchRegex },
      { category: searchRegex },
      { tags: searchRegex },
      { aliases: searchRegex },
      { keywords: searchRegex },
      { instagramKeywords: searchRegex },
      { productFamily: searchRegex },
      { productCollection: searchRegex },
      { colors: searchRegex },
      { visualKeywords: searchRegex }
    ];
  }

  return filters;
}

function scoreTokenAgainstArray(token, values = []) {
  return values.some((value) => normalizeSearchText(value) === token)
    ? 14
    : values.some((value) => normalizeSearchText(value).includes(token))
      ? 8
      : 0;
}

function buildSearchMeta(product, normalizedQuery, tokens) {
  const name = normalizeSearchText(product.name);
  const description = normalizeSearchText(product.description);
  const brand = normalizeSearchText(product.brand);
  const category = normalizeSearchText(product.category);
  const productFamily = normalizeSearchText(product.productFamily);
  const productCollection = normalizeSearchText(product.productCollection);
  const aliases = Array.isArray(product.aliases) ? product.aliases : [];
  const keywords = Array.isArray(product.keywords) ? product.keywords : [];
  const instagramKeywords = Array.isArray(product.instagramKeywords)
    ? product.instagramKeywords
    : [];
  const colors = Array.isArray(product.colors) ? product.colors : [];
  const visualKeywords = Array.isArray(product.visualKeywords) ? product.visualKeywords : [];
  const tags = Array.isArray(product.tags) ? product.tags : [];
  const sizeValue =
    product.size && product.size.value !== undefined && product.size.value !== null
      ? String(product.size.value)
      : "";

  let score = 0;
  const reasons = [];

  if (normalizedQuery && name === normalizedQuery) {
    score += 120;
    reasons.push("exact_name");
  }

  if (normalizedQuery && product.slug === normalizedQuery.replace(/\s+/g, "-")) {
    score += 115;
    reasons.push("exact_slug");
  }

  if (normalizedQuery && name.includes(normalizedQuery)) {
    score += 70;
    reasons.push("name_phrase");
  }

  if (normalizedQuery && description.includes(normalizedQuery)) {
    score += 25;
    reasons.push("description_phrase");
  }

  tokens.forEach((token) => {
    if (name.includes(token)) {
      score += 24;
      reasons.push(`name:${token}`);
    }
    if (brand.includes(token)) {
      score += 15;
      reasons.push(`brand:${token}`);
    }
    if (category === token) {
      score += 28;
      reasons.push(`category_exact:${token}`);
    } else if (category.split("-").includes(token)) {
      score += 8;
      reasons.push(`category_partial:${token}`);
    } else if (category.includes(token)) {
      score += 6;
      reasons.push(`category_loose:${token}`);
    }
    if (productFamily === token) {
      score += 18;
      reasons.push(`family_exact:${token}`);
    } else if (productFamily.split("-").includes(token)) {
      score += 8;
      reasons.push(`family_partial:${token}`);
    } else if (productFamily.includes(token)) {
      score += 5;
      reasons.push(`family_loose:${token}`);
    }
    if (productCollection.includes(token)) {
      score += 14;
      reasons.push(`collection:${token}`);
    }
    if (description.includes(token)) {
      score += 8;
      reasons.push(`description:${token}`);
    }

    score += scoreTokenAgainstArray(token, aliases);
    score += scoreTokenAgainstArray(token, keywords);
    score += scoreTokenAgainstArray(token, instagramKeywords);
    score += scoreTokenAgainstArray(token, colors);
    score += scoreTokenAgainstArray(token, visualKeywords);
    score += scoreTokenAgainstArray(token, tags);

    if (sizeValue && token === sizeValue) {
      score += 18;
      reasons.push(`size:${token}`);
    }
  });

  if (product.stockStatus === "in_stock") {
    score += 10;
    reasons.push("in_stock_bonus");
  } else if (product.stockStatus === "out_of_stock") {
    score -= 10;
    reasons.push("out_of_stock_penalty");
  }

  if (product.stockQuantity > 0) {
    score += 4;
  }

  return {
    score,
    reasons,
    hasQueryMatch: reasons.some(
      (reason) => !reason.endsWith("_bonus") && !reason.endsWith("_penalty")
    )
  };
}

function getPrimaryReason(reasons = []) {
  return reasons[0] || "broad_match";
}

function rankSearchResults(products, query = {}) {
  const normalizedQuery = normalizeSearchText(query.q || "");
  const tokens = tokenizeSearchText(query.q || "");

  const rankedItems = products
    .map((product) => {
      const meta = buildSearchMeta(product, normalizedQuery, tokens);

      return {
        ...product,
        matchScore: meta.score,
        matchReason: getPrimaryReason(meta.reasons),
        matchSignals: meta.reasons,
        hasQueryMatch: meta.hasQueryMatch
      };
    })
    .filter((product) => {
      if (tokens.length === 0) {
        return true;
      }

      return product.matchScore > 0 && product.hasQueryMatch;
    })
    .sort((left, right) => {
      if (right.matchScore !== left.matchScore) return right.matchScore - left.matchScore;
      if (left.stockStatus !== right.stockStatus) return left.stockStatus === "in_stock" ? -1 : 1;
      return left.name.localeCompare(right.name);
    });

  return {
    normalizedQuery,
    tokens,
    rankedItems
  };
}

function buildAlternativeSuggestions(primaryMatch, rankedItems = [], options = {}) {
  if (!primaryMatch) return [];

  const sameGroupSuggestions = rankedItems.filter((item) => {
    if (item._id?.toString() === primaryMatch._id?.toString()) return false;

    const sameSimilarGroup =
      primaryMatch.similarGroup && item.similarGroup && item.similarGroup === primaryMatch.similarGroup;
    const sameFamily =
      primaryMatch.productFamily && item.productFamily && item.productFamily === primaryMatch.productFamily;
    const sameCollection =
      primaryMatch.productCollection &&
      item.productCollection &&
      item.productCollection === primaryMatch.productCollection;
    const sameCategory =
      primaryMatch.category && item.category && item.category === primaryMatch.category;

    return (sameSimilarGroup || sameFamily || sameCollection || sameCategory) &&
      item.stockStatus === "in_stock";
  });

  if (options.allowBroadFallback !== true) return sameGroupSuggestions.slice(0, 4);

  const fallbackSuggestions = rankedItems.filter((item) => {
    if (item._id?.toString() === primaryMatch._id?.toString()) return false;
    return item.stockStatus === "in_stock";
  });

  const uniqueAlternatives = [];
  const seenIds = new Set();

  [...sameGroupSuggestions, ...fallbackSuggestions].forEach((item) => {
    const id = item._id?.toString();
    if (!id || seenIds.has(id)) return;
    seenIds.add(id);
    uniqueAlternatives.push(item);
  });

  return uniqueAlternatives.slice(0, 4);
}

function normalizeProductPayload(payload = {}) {
  const normalizedImageUrls = toArray(payload.imageUrls);
  const normalizedPayload = {
    ...payload,
    tags: toArray(payload.tags).map((tag) => tag.toLowerCase()),
    colors: toArray(payload.colors).map((color) => color.toLowerCase()),
    imageUrls: normalizedImageUrls,
    keywords: toArray(payload.keywords).map((item) => item.toLowerCase()),
    aliases: toArray(payload.aliases).map((item) => item.toLowerCase()),
    instagramKeywords: toArray(payload.instagramKeywords).map((item) => item.toLowerCase()),
    imageLabels: toArray(payload.imageLabels).map((item) => item.toLowerCase()),
    visualKeywords: toArray(payload.visualKeywords).map((item) => item.toLowerCase())
  };

  if (payload.size && payload.size.value !== undefined) {
    normalizedPayload.size = {
      value: Number(payload.size.value),
      unit: payload.size.unit ? String(payload.size.unit).trim().toLowerCase() : ""
    };
  }

  if (payload.ageRange) {
    normalizedPayload.ageRange = {
      minMonths:
        payload.ageRange.minMonths !== undefined && payload.ageRange.minMonths !== null
          ? Number(payload.ageRange.minMonths)
          : null,
      maxMonths:
        payload.ageRange.maxMonths !== undefined && payload.ageRange.maxMonths !== null
          ? Number(payload.ageRange.maxMonths)
          : null,
      label: payload.ageRange.label ? String(payload.ageRange.label).trim() : ""
    };
  }

  if (payload.price !== undefined) normalizedPayload.price = Number(payload.price);
  if (payload.stockQuantity !== undefined) normalizedPayload.stockQuantity = Number(payload.stockQuantity);
  if (payload.packSize !== undefined && payload.packSize !== null) {
    normalizedPayload.packSize = Number(payload.packSize);
  }

  [
    "subCategory",
    "productFamily",
    "productLine",
    "productCollection",
    "material",
    "flowType",
    "similarGroup",
    "styleGroup"
  ].forEach((field) => {
    if (payload[field] !== undefined && payload[field] !== null) {
      normalizedPayload[field] = String(payload[field]).trim().toLowerCase();
    }
  });

  if (payload.collection !== undefined && payload.collection !== null) {
    normalizedPayload.productCollection = String(payload.collection).trim().toLowerCase();
  }

  if (payload.coverImageUrl === undefined && normalizedImageUrls.length > 0) {
    normalizedPayload.coverImageUrl = normalizedImageUrls[0];
  }

  return normalizedPayload;
}

function assertProductFound(product) {
  if (!product) {
    throw new AppError("Product not found", 404);
  }
}

module.exports = {
  assertProductFound,
  buildAlternativeSuggestions,
  buildProductFilters,
  normalizeProductPayload,
  rankSearchResults
};

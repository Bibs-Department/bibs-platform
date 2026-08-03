const {
  archiveProductById,
  countProducts,
  createProduct: createProductRecord,
  findProductBySlug,
  findProducts,
  updateProductById
} = require("../infrastructure/product.repository");
const {
  assertProductFound,
  buildAlternativeSuggestions,
  buildProductFilters,
  normalizeProductPayload,
  rankSearchResults
} = require("../domain/product.domain");

function getPagination(query = {}) {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 12, 1), 100);

  return {
    page,
    limit,
    skip: (page - 1) * limit
  };
}

function buildPagination({ page, limit, total }) {
  return {
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1
  };
}

async function listProducts(query = {}) {
  const { page, limit, skip } = getPagination(query);
  const filters = buildProductFilters(query);

  const [items, total] = await Promise.all([
    findProducts(filters, { sort: { createdAt: -1 }, skip, limit }),
    countProducts(filters)
  ]);

  return {
    ok: true,
    items,
    pagination: buildPagination({ page, limit, total }),
    filters
  };
}

async function searchProducts(query = {}) {
  if (!query.q || !String(query.q).trim()) {
    return listProducts(query);
  }

  const { page, limit, skip } = getPagination(query);
  const filters = buildProductFilters(query, { includeSearch: false });
  const baseCandidates = await findProducts(filters, { lean: true });
  const { normalizedQuery, tokens, rankedItems } = rankSearchResults(baseCandidates, query);
  const paginatedItems = rankedItems.slice(skip, skip + limit);
  const primaryMatch = rankedItems[0] || null;
  const primaryInStock = Boolean(primaryMatch && primaryMatch.stockStatus === "in_stock");
  const alternatives =
    primaryMatch && !primaryInStock
      ? buildAlternativeSuggestions(primaryMatch, rankedItems, { allowBroadFallback: true })
      : buildAlternativeSuggestions(primaryMatch, rankedItems, { allowBroadFallback: false }).slice(0, 3);

  return {
    ok: true,
    items: paginatedItems,
    pagination: buildPagination({ page, limit, total: rankedItems.length }),
    filters,
    queryAnalysis: {
      normalizedQuery,
      tokens,
      resultCount: rankedItems.length,
      primaryStockStatus: primaryMatch?.stockStatus || null,
      hasPrimaryInStockMatch: primaryInStock,
      shouldOfferAlternatives: Boolean(!primaryInStock && alternatives.length > 0)
    },
    primaryMatch,
    alternatives
  };
}

async function getProductBySlug(slug) {
  const product = await findProductBySlug(String(slug).trim().toLowerCase(), { isActive: true });
  assertProductFound(product);

  return {
    ok: true,
    item: product
  };
}

async function createProduct(payload = {}) {
  const product = await createProductRecord(normalizeProductPayload(payload));

  return {
    ok: true,
    item: product,
    message: "Product created successfully"
  };
}

async function updateProduct(id, payload = {}) {
  const product = await updateProductById(id, normalizeProductPayload(payload));
  assertProductFound(product);

  return {
    ok: true,
    item: product,
    message: "Product updated successfully"
  };
}

async function archiveProduct(id) {
  const product = await archiveProductById(id);
  assertProductFound(product);

  return {
    ok: true,
    item: product,
    message: "Product archived successfully"
  };
}

module.exports = {
  archiveProduct,
  createProduct,
  getProductBySlug,
  listProducts,
  searchProducts,
  updateProduct
};

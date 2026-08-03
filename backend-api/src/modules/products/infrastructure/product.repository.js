const Product = require("./product.model");

function findProducts(filters, options = {}) {
  const query = Product.find(filters);

  if (options.lean) {
    query.lean();
  }

  if (options.sort) {
    query.sort(options.sort);
  }

  if (options.skip !== undefined) {
    query.skip(options.skip);
  }

  if (options.limit !== undefined) {
    query.limit(options.limit);
  }

  return query;
}

function countProducts(filters) {
  return Product.countDocuments(filters);
}

function findProductBySlug(slug, filters = {}) {
  return Product.findOne({
    slug,
    ...filters
  });
}

function findProductById(id) {
  return Product.findById(id);
}

function createProduct(payload) {
  return Product.create(payload);
}

function updateProductById(id, payload) {
  return Product.findByIdAndUpdate(id, payload, {
    returnDocument: "after",
    runValidators: true
  });
}

function archiveProductById(id) {
  return Product.findByIdAndUpdate(
    id,
    { isActive: false },
    { returnDocument: "after", runValidators: true }
  );
}

module.exports = {
  archiveProductById,
  countProducts,
  createProduct,
  findProductById,
  findProductBySlug,
  findProducts,
  updateProductById
};

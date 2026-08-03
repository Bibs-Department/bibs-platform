const {
  archiveProduct,
  createProduct,
  getProductBySlug,
  listProducts,
  searchProducts,
  updateProduct
} = require("../application/product.service");

async function listProductsController(req, res, next) {
  try {
    const result = await listProducts(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function searchProductsController(req, res, next) {
  try {
    const result = await searchProducts(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getProductBySlugController(req, res, next) {
  try {
    const result = await getProductBySlug(req.params.slug);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function createProductController(req, res, next) {
  try {
    const result = await createProduct(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function updateProductController(req, res, next) {
  try {
    const result = await updateProduct(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function archiveProductController(req, res, next) {
  try {
    const result = await archiveProduct(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  archiveProductController,
  createProductController,
  getProductBySlugController,
  listProductsController,
  searchProductsController,
  updateProductController
};

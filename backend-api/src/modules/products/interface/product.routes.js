const express = require("express");

const {
  archiveProductController,
  createProductController,
  getProductBySlugController,
  listProductsController,
  searchProductsController,
  updateProductController
} = require("./product.controller");
const { validateProductPayload } = require("./product.validator");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.get("/", asyncHandler(listProductsController));
router.get("/search", asyncHandler(searchProductsController));
router.get("/:slug", asyncHandler(getProductBySlugController));
router.post("/", requireAdminAuth, validateProductPayload, asyncHandler(createProductController));
router.put("/:id", requireAdminAuth, validateProductPayload, asyncHandler(updateProductController));
router.delete("/:id", requireAdminAuth, asyncHandler(archiveProductController));

module.exports = router;

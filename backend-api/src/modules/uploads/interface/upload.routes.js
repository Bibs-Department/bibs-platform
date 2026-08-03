const express = require("express");

const {
  uploadCustomerImageController,
  uploadProductImageController
} = require("./upload.controller");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.post("/product-image", requireAdminAuth, asyncHandler(uploadProductImageController));
router.post("/customer-image", requireAdminAuth, asyncHandler(uploadCustomerImageController));

module.exports = router;

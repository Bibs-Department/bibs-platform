const express = require("express");

const {
  createCustomerController,
  getCustomerByIdController,
  listCustomersController
} = require("./customer.controller");
const { validateCustomerPayload } = require("./customer.validator");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.get("/", requireAdminAuth, asyncHandler(listCustomersController));
router.get("/:id", requireAdminAuth, asyncHandler(getCustomerByIdController));
router.post("/", requireAdminAuth, validateCustomerPayload, asyncHandler(createCustomerController));

module.exports = router;

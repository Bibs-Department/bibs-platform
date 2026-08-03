const express = require("express");

const {
  createOrderController,
  getOrderByIdController,
  listOrdersController,
  updateOrderStatusController
} = require("./order.controller");
const {
  validateOrderPayload,
  validateOrderStatusPayload
} = require("./order.validator");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.get("/", requireAdminAuth, asyncHandler(listOrdersController));
router.get("/:id", requireAdminAuth, asyncHandler(getOrderByIdController));
router.post("/", requireAdminAuth, validateOrderPayload, asyncHandler(createOrderController));
router.patch("/:id/status", requireAdminAuth, validateOrderStatusPayload, asyncHandler(updateOrderStatusController));

module.exports = router;

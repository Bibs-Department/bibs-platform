const express = require("express");

const {
  createHandoffController,
  listHandoffsController,
  updateHandoffController
} = require("./handoff.controller");
const {
  validateHandoffPayload,
  validateHandoffUpdatePayload
} = require("./handoff.validator");
const { requireAdminAuth } = require("../../auth/interface/auth.middleware");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.get("/", requireAdminAuth, asyncHandler(listHandoffsController));
router.post("/", requireAdminAuth, validateHandoffPayload, asyncHandler(createHandoffController));
router.patch("/:id", requireAdminAuth, validateHandoffUpdatePayload, asyncHandler(updateHandoffController));

module.exports = router;

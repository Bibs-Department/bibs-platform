const express = require("express");

const {
  currentAdminController,
  loginController,
  logoutController
} = require("./auth.controller");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.post("/login", asyncHandler(loginController));
router.get("/me", asyncHandler(currentAdminController));
router.post("/logout", asyncHandler(logoutController));

module.exports = router;

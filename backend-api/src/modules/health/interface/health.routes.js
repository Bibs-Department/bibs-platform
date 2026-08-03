const express = require("express");

const { healthController } = require("./health.controller");
const { asyncHandler } = require("../../../shared/http/async-handler");

const router = express.Router();

router.get("/", asyncHandler(healthController));

module.exports = router;

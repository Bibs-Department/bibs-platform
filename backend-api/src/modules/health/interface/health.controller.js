function healthController(req, res) {
  res.json({
    ok: true,
    service: "backend-api"
  });
}

module.exports = {
  healthController
};

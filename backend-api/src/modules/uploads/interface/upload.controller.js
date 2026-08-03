function uploadProductImageController(req, res) {
  res.status(201).json({
    ok: true,
    message: "Product image upload endpoint placeholder"
  });
}

function uploadCustomerImageController(req, res) {
  res.status(201).json({
    ok: true,
    message: "Customer image upload endpoint placeholder"
  });
}

module.exports = {
  uploadCustomerImageController,
  uploadProductImageController
};

const {
  createCustomer,
  getCustomerById,
  listCustomers
} = require("../application/customer.service");

async function listCustomersController(req, res, next) {
  try {
    const result = await listCustomers(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getCustomerByIdController(req, res, next) {
  try {
    const result = await getCustomerById(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function createCustomerController(req, res, next) {
  try {
    const result = await createCustomer(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createCustomerController,
  getCustomerByIdController,
  listCustomersController
};

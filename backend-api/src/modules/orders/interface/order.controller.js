const {
  createOrder,
  getOrderById,
  listOrders,
  updateOrderStatus
} = require("../application/order.service");

async function listOrdersController(req, res, next) {
  try {
    const result = await listOrders(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function getOrderByIdController(req, res, next) {
  try {
    const result = await getOrderById(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function createOrderController(req, res, next) {
  try {
    const result = await createOrder(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function updateOrderStatusController(req, res, next) {
  try {
    const result = await updateOrderStatus(req.params.id, req.body.status);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createOrderController,
  getOrderByIdController,
  listOrdersController,
  updateOrderStatusController
};

const {
  createHandoff,
  listHandoffs,
  updateHandoff
} = require("../application/handoff.service");

async function listHandoffsController(req, res, next) {
  try {
    const result = await listHandoffs(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function createHandoffController(req, res, next) {
  try {
    const result = await createHandoff(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function updateHandoffController(req, res, next) {
  try {
    const result = await updateHandoff(req.params.id, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createHandoffController,
  listHandoffsController,
  updateHandoffController
};

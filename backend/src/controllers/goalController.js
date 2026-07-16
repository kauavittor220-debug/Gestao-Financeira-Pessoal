const goalModel = require('../models/goalModel');

async function list(req, res) {
  const goals = await goalModel.listByUser(req.userId);
  res.json({ goals });
}

async function create(req, res) {
  const { name, targetAmount, targetDate } = req.body;
  if (!name || !targetAmount) {
    return res.status(400).json({ error: 'name e targetAmount são obrigatórios.' });
  }
  const goal = await goalModel.create(req.userId, { name, targetAmount, targetDate });
  res.status(201).json({ goal });
}

async function contribute(req, res) {
  const { id } = req.params;
  const { amount } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'amount deve ser maior que zero.' });
  }
  const goal = await goalModel.contribute(req.userId, id, amount);
  if (!goal) {
    return res.status(404).json({ error: 'Meta não encontrada.' });
  }
  res.json({ goal });
}

async function remove(req, res) {
  const { id } = req.params;
  const deleted = await goalModel.remove(req.userId, id);
  if (!deleted) {
    return res.status(404).json({ error: 'Meta não encontrada.' });
  }
  res.status(204).send();
}

module.exports = { list, create, contribute, remove };

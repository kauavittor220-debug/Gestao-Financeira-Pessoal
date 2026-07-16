const transactionModel = require('../models/transactionModel');

async function list(req, res) {
  const { type, from, to, categoryId } = req.query;
  const transactions = await transactionModel.listByUser(req.userId, {
    type,
    from,
    to,
    categoryId,
  });
  res.json({ transactions });
}

async function create(req, res) {
  try {
    const { type, description, amount, categoryId, occurredOn } = req.body;
    if (!type || !description || !amount) {
      return res.status(400).json({ error: 'type, description e amount são obrigatórios.' });
    }
    const transaction = await transactionModel.create(req.userId, {
      type,
      description,
      amount,
      categoryId,
      occurredOn,
    });
    res.status(201).json({ transaction });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar transação.' });
  }
}

async function update(req, res) {
  const { id } = req.params;
  const transaction = await transactionModel.update(req.userId, id, req.body);
  if (!transaction) {
    return res.status(404).json({ error: 'Transação não encontrada.' });
  }
  res.json({ transaction });
}

async function remove(req, res) {
  const { id } = req.params;
  const deleted = await transactionModel.remove(req.userId, id);
  if (!deleted) {
    return res.status(404).json({ error: 'Transação não encontrada.' });
  }
  res.status(204).send();
}

module.exports = { list, create, update, remove };

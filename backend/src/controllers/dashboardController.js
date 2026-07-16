const transactionModel = require('../models/transactionModel');

async function getSummary(req, res) {
  const { totals, monthly, byCategory } = await transactionModel.summary(req.userId);

  const income = Number(totals.find((t) => t.type === 'income')?.total || 0);
  const expense = Number(totals.find((t) => t.type === 'expense')?.total || 0);

  res.json({
    balance: income - expense,
    income,
    expense,
    savingsRate: income > 0 ? Number((((income - expense) / income) * 100).toFixed(1)) : 0,
    monthly,
    byCategory,
  });
}

module.exports = { getSummary };

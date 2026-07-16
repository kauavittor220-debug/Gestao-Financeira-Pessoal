const db = require('../config/db');

async function listByUser(userId) {
  const result = await db.query(
    'SELECT * FROM goals WHERE user_id = $1 ORDER BY created_at DESC',
    [userId]
  );
  return result.rows;
}

async function create(userId, { name, targetAmount, targetDate }) {
  const result = await db.query(
    `INSERT INTO goals (user_id, name, target_amount, target_date)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, name, targetAmount, targetDate || null]
  );
  return result.rows[0];
}

async function contribute(userId, id, amount) {
  const result = await db.query(
    `UPDATE goals
     SET current_amount = LEAST(current_amount + $1, target_amount)
     WHERE id = $2 AND user_id = $3
     RETURNING *`,
    [amount, id, userId]
  );
  return result.rows[0];
}

async function remove(userId, id) {
  const result = await db.query(
    'DELETE FROM goals WHERE id = $1 AND user_id = $2 RETURNING id',
    [id, userId]
  );
  return result.rowCount > 0;
}

module.exports = { listByUser, create, contribute, remove };

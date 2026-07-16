const db = require('../config/db');

async function listByUser(userId, { type, from, to, categoryId } = {}) {
  const conditions = ['user_id = $1'];
  const params = [userId];

  if (type) {
    params.push(type);
    conditions.push(`type = $${params.length}`);
  }
  if (from) {
    params.push(from);
    conditions.push(`occurred_on >= $${params.length}`);
  }
  if (to) {
    params.push(to);
    conditions.push(`occurred_on <= $${params.length}`);
  }
  if (categoryId) {
    params.push(categoryId);
    conditions.push(`category_id = $${params.length}`);
  }

  const result = await db.query(
    `SELECT t.*, c.name AS category_name, c.color AS category_color
     FROM transactions t
     LEFT JOIN categories c ON c.id = t.category_id
     WHERE ${conditions.join(' AND ')}
     ORDER BY occurred_on DESC, t.id DESC`,
    params
  );
  return result.rows;
}

async function create(userId, { type, description, amount, categoryId, occurredOn }) {
  const result = await db.query(
    `INSERT INTO transactions (user_id, category_id, type, description, amount, occurred_on)
     VALUES ($1, $2, $3, $4, $5, COALESCE($6, CURRENT_DATE))
     RETURNING *`,
    [userId, categoryId || null, type, description, amount, occurredOn || null]
  );
  return result.rows[0];
}

async function update(userId, id, { description, amount, categoryId, occurredOn, type }) {
  const result = await db.query(
    `UPDATE transactions
     SET description = COALESCE($1, description),
         amount = COALESCE($2, amount),
         category_id = COALESCE($3, category_id),
         occurred_on = COALESCE($4, occurred_on),
         type = COALESCE($5, type)
     WHERE id = $6 AND user_id = $7
     RETURNING *`,
    [description, amount, categoryId, occurredOn, type, id, userId]
  );
  return result.rows[0];
}

async function remove(userId, id) {
  const result = await db.query(
    'DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING id',
    [id, userId]
  );
  return result.rowCount > 0;
}

async function summary(userId) {
  const totals = await db.query(
    `SELECT type, COALESCE(SUM(amount), 0) AS total
     FROM transactions
     WHERE user_id = $1
     GROUP BY type`,
    [userId]
  );

  const monthly = await db.query(
    `SELECT to_char(date_trunc('month', occurred_on), 'YYYY-MM') AS month,
            type,
            SUM(amount) AS total
     FROM transactions
     WHERE user_id = $1 AND occurred_on >= CURRENT_DATE - INTERVAL '6 months'
     GROUP BY month, type
     ORDER BY month`,
    [userId]
  );

  const byCategory = await db.query(
    `SELECT c.name AS category, c.color AS color, SUM(t.amount) AS total
     FROM transactions t
     JOIN categories c ON c.id = t.category_id
     WHERE t.user_id = $1 AND t.type = 'expense'
       AND t.occurred_on >= date_trunc('month', CURRENT_DATE)
     GROUP BY c.name, c.color
     ORDER BY total DESC`,
    [userId]
  );

  return { totals: totals.rows, monthly: monthly.rows, byCategory: byCategory.rows };
}

module.exports = { listByUser, create, update, remove, summary };

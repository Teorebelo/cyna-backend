const pool = require('../config/database');
const { NotFoundError } = require('../errors/AppError');

class SubscriptionRepository {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM subscriptions');
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM subscriptions WHERE id = ?', [id]);
    if (rows.length === 0) throw new NotFoundError('Abonnement introuvable : ' + id);
    return rows[0];
  }

  async findByUserId(userId) {
    const [rows] = await pool.query('SELECT * FROM subscriptions WHERE user_id = ?', [userId]);
    return rows;
  }

  async create(data) {
    const { user_id, product_id, plan_type, expires_at } = data;
    const [result] = await pool.query(
      'INSERT INTO subscriptions (user_id, product_id, plan_type, expires_at) VALUES (?, ?, ?, ?)',
      [user_id, product_id, plan_type, expires_at]
    );
    return this.findById(result.insertId);
  }

  async updateStatus(id, status) {
    await pool.query('UPDATE subscriptions SET status = ? WHERE id = ?', [status, id]);
    return this.findById(id);
  }
}

module.exports = new SubscriptionRepository();
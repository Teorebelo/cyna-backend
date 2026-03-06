const pool = require('../config/database');
const { NotFoundError } = require('../errors/AppError');

class ProductRepository {

  async findAll(filters = {}) {
    let query = 'SELECT id, name, description, price, category, is_available FROM products WHERE 1=1';
    const params = [];

    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    query += ' ORDER BY name ASC';
    const [rows] = await pool.query(query, params);
    return rows;
  }

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, name, description, price, category, is_available FROM products WHERE id = ?',
      [id]
    );
    if (rows.length === 0) throw new NotFoundError('Produit introuvable : ' + id);
    return rows[0];
  }

  async create(data) {
    const { name, description, price, category, is_available } = data;
    const [result] = await pool.query(
      'INSERT INTO products (name, description, price, category, is_available) VALUES (?, ?, ?, ?, ?)',
      [name, description, price, category, is_available ?? true]
    );
    return this.findById(result.insertId);
  }

  async update(id, data) {
    const fields = Object.keys(data);
    if (fields.length === 0) return this.findById(id);

    const setClause = fields.map(f => `${f} = ?`).join(', ');
    const values = [...Object.values(data), id];

    await pool.query(`UPDATE products SET ${setClause} WHERE id = ?`, values);
    return this.findById(id);
  }

  async delete(id) {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
    if (result.affectedRows === 0) throw new NotFoundError('Produit introuvable : ' + id);
  }
}

module.exports = new ProductRepository();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { ValidationError, UnauthorizedError } = require('../errors/AppError');
const pool = require('../config/database');

class AuthService {

  async register(email, password, firstName, lastName) {
    const [existing] = await pool.query('SELECT id FROM utilisateurs WHERE email = ?', [email]);
    if (existing.length > 0) throw new ValidationError('Email déjà utilisé');

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      'INSERT INTO utilisateurs (prenom, nom, email, mot_de_passe) VALUES (?, ?, ?, ?)',
      [firstName, lastName, email, passwordHash]
    );
    const user = { id: result.insertId, email, firstName, lastName, role: 'user' };
    return this._generateTokens(user);
  }

  async login(email, password) {
    const [rows] = await pool.query('SELECT * FROM utilisateurs WHERE email = ?', [email]);
    if (rows.length === 0) throw new UnauthorizedError('Email ou mot de passe incorrect');

    const user = rows[0];
    const isValid = await bcrypt.compare(password, user.mot_de_passe);
    if (!isValid) throw new UnauthorizedError('Email ou mot de passe incorrect');

    return this._generateTokens(user);
  }

  _generateTokens(user) {
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email, role: user.role || 'user' },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: '7d' }
    );
    return { accessToken, refreshToken };
  }
}

module.exports = new AuthService();
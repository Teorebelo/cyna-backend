const jwt = require('jsonwebtoken');
const { UnauthorizedError, ForbiddenError } = require('../errors/AppError');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Token manquant'));
  }
  const token = authHeader.split(' ')[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    next(new UnauthorizedError('Token invalide ou expiré'));
  }
}

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return next(new ForbiddenError('Accès admin requis'));
  }
  next();
}

module.exports = { authenticate, requireAdmin };
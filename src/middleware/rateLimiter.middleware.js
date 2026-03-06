const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: 'Trop de tentatives. Réessayez dans 1 minute.', code: 429 }}
});

const subscriptionLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { success: false, error: { message: 'Trop de requêtes.', code: 429 }}
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 200,
  message: { success: false, error: { message: 'Trop de requêtes.', code: 429 }}
});

module.exports = { loginLimiter, subscriptionLimiter, apiLimiter };
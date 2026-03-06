const authService = require('../services/auth.service');

class AuthController {
  async register(req, res, next) {
    try {
      const { email, password, firstName, lastName } = req.body;
      const tokens = await authService.register(email, password, firstName, lastName);
      res.status(201).json({ success: true, data: tokens });
    } catch (err) { next(err); }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const tokens = await authService.login(email, password);
      res.json({ success: true, data: tokens });
    } catch (err) { next(err); }
  }
}

module.exports = new AuthController();
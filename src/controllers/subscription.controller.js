const subscriptionService = require('../services/subscription.service');

class SubscriptionController {
  async getAll(req, res, next) {
    try {
      const subscriptions = await subscriptionService.getAllSubscriptions();
      res.json({ success: true, data: subscriptions, count: subscriptions.length });
    } catch (err) { next(err); }
  }

  async getByUser(req, res, next) {
    try {
      const subscriptions = await subscriptionService.getSubscriptionsByUser(req.params.userId);
      res.json({ success: true, data: subscriptions });
    } catch (err) { next(err); }
  }

  async create(req, res, next) {
    try {
      const subscription = await subscriptionService.createSubscription(req.body);
      res.status(201).json({ success: true, data: subscription });
    } catch (err) { next(err); }
  }
}

module.exports = new SubscriptionController();
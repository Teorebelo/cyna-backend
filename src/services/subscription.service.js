const subscriptionRepository = require('../repositories/subscription.repository');
const productRepository = require('../repositories/product.repository');
const { ValidationError } = require('../errors/AppError');

class SubscriptionService {
  async getAllSubscriptions() {
    return await subscriptionRepository.findAll();
  }

  async getSubscriptionsByUser(userId) {
    return await subscriptionRepository.findByUserId(userId);
  }

  async createSubscription(data) {
    const { user_id, product_id, plan_type } = data;

    const validPlans = ['monthly', 'annual'];
    if (!validPlans.includes(plan_type)) {
      throw new ValidationError('Plan invalide. Valeurs acceptées : monthly, annual');
    }

    const product = await productRepository.findById(product_id);
    if (!product.is_available) {
      throw new ValidationError('Ce produit est temporairement indisponible.');
    }

    const now = new Date();
    const expires_at = plan_type === 'monthly'
      ? new Date(now.setMonth(now.getMonth() + 1))
      : new Date(now.setFullYear(now.getFullYear() + 1));

    return await subscriptionRepository.create({ user_id, product_id, plan_type, expires_at });
  }
}

module.exports = new SubscriptionService();
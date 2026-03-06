const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

class StripeService {

  async getOrCreateCustomer(user) {
    if (user.stripe_customer_id) {
      return await stripe.customers.retrieve(user.stripe_customer_id);
    }
    const customer = await stripe.customers.create({
      email: user.email,
      name: `${user.prenom} ${user.nom}`,
      metadata: { cyna_user_id: user.id }
    });
    return customer;
  }

  async createSubscription(stripeCustomerId, stripePriceId) {
    return await stripe.subscriptions.create({
      customer: stripeCustomerId,
      items: [{ price: stripePriceId }],
      payment_behavior: 'default_incomplete',
      expand: ['latest_invoice.payment_intent'],
    });
  }

  async cancelSubscription(stripeSubscriptionId) {
    return await stripe.subscriptions.cancel(stripeSubscriptionId);
  }

  verifyWebhook(rawBody, signature) {
    return stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  }
}

module.exports = new StripeService();
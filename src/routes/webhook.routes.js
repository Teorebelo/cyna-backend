const express = require('express');
const router = express.Router();
const stripeService = require('../services/stripe.service');
const subscriptionRepository = require('../repositories/subscription.repository');

router.post('/', async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripeService.verifyWebhook(req.rawBody, sig);
    } catch (err) {
      console.error('[Webhook] Signature invalide:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    console.log('[Webhook] Événement reçu :', event.type);

    switch (event.type) {
      case 'invoice.payment_succeeded':
        const subId = event.data.object.subscription;
        if (subId) await subscriptionRepository.updateByStripeId(subId, 'active');
        console.log('[Webhook] ✅ Abonnement activé :', subId);
        break;
      case 'customer.subscription.deleted':
        const cancelledId = event.data.object.id;
        await subscriptionRepository.updateByStripeId(cancelledId, 'cancelled');
        break;
      case 'invoice.payment_failed':
        const failedId = event.data.object.subscription;
        if (failedId) await subscriptionRepository.updateByStripeId(failedId, 'payment_failed');
        break;
      default:
        console.log(`[Webhook] Événement non géré : ${event.type}`);
    }

    res.json({ received: true });
});

module.exports = router;
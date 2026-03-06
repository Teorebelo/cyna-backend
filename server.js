const express = require('express');
const dotenv  = require('dotenv');
const helmet  = require('helmet');
const cors    = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');
dotenv.config();

const app = express();

// ⚠️ Webhook AVANT tout le reste
app.use('/api/webhooks/stripe', (req, res, next) => {
  let data = '';
  req.setEncoding('utf8');
  req.on('data', chunk => { data += chunk; });
  req.on('end', () => {
    req.rawBody = Buffer.from(data);
    next();
  });
}, require('./src/routes/webhook.routes'));

app.use(express.json());

const { apiLimiter } = require('./src/middleware/rateLimiter.middleware');
app.use('/api/', apiLimiter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  explorer: true,
  customSiteTitle: 'CYNA API Docs',
}));

app.use('/api/products',      require('./src/routes/product.routes'));
app.use('/api/subscriptions', require('./src/routes/subscription.routes'));
app.use('/api/auth',          require('./src/routes/auth.routes'));
app.use('/health',            require('./src/routes/health.routes'));

app.use(require('./src/middleware/errorHandler.middleware'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur CYNA démarré sur le port ${PORT}`);
  console.log(`📚 Swagger dispo sur http://localhost:${PORT}/api-docs`);
});
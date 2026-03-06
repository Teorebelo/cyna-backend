const swaggerJsDoc = require('swagger-jsdoc');
const path = require('path');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CYNA API',
      version: '1.0.0',
      description: 'API de la plateforme SaaS Cybersécurité CYNA',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Développement' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
      }
    }
  },
  apis: [path.join(__dirname, '../routes/*.js')],
};

module.exports = swaggerJsDoc(options);
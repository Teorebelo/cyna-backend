const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/product.controller');
const validate   = require('../middleware/validate.middleware');
const { CreateProductSchema, UpdateProductSchema } = require('../validation/product.schema');

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Retourne le catalogue de produits CYNA
 *     tags: [Produits]
 *     responses:
 *       200:
 *         description: Liste des produits
 */
router.get('/', controller.getAll.bind(controller));

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Retourne un produit par son ID
 *     tags: [Produits]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Produit trouvé
 *       404:
 *         description: Produit introuvable
 */
router.get('/:id', controller.getById.bind(controller));

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Créer un nouveau produit
 *     tags: [Produits]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               category:
 *                 type: string
 *                 enum: [EDR, XDR, SOC]
 *     responses:
 *       201:
 *         description: Produit créé
 */
router.post('/',      validate(CreateProductSchema), controller.create.bind(controller));
router.put('/:id',    validate(UpdateProductSchema), controller.update.bind(controller));
router.delete('/:id', controller.delete.bind(controller));

module.exports = router;
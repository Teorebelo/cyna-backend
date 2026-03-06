const { z } = require('zod');

const CYNA_CATEGORIES = ['EDR', 'XDR', 'SOC'];

const CreateProductSchema = z.object({
  name:         z.string().min(3, 'Nom trop court (min 3 caractères)').max(100),
  description:  z.string().min(10, 'Description trop courte (min 10 caractères)'),
  price:        z.number().positive('Le prix doit être supérieur à 0'),
  category:     z.enum(CYNA_CATEGORIES, { errorMap: () => ({ message: 'Catégorie invalide. Valeurs acceptées : EDR, XDR, SOC' }) }),
  is_available: z.boolean().optional().default(true),
});

const UpdateProductSchema = CreateProductSchema.partial();

module.exports = { CreateProductSchema, UpdateProductSchema };
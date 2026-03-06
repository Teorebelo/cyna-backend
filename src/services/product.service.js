const productRepository = require('../repositories/product.repository');
const { ValidationError } = require('../errors/AppError');

const CATEGORIES_VALIDES = ['EDR', 'XDR', 'SOC'];

class ProductService {

  async getAllProducts(filters) {
    return await productRepository.findAll(filters);
  }

  async getProductById(id) {
    return await productRepository.findById(id);
  }

  async createProduct(data) {
    // Règle métier 1 : le prix doit être positif
    if (data.price <= 0) {
      throw new ValidationError('Le prix doit être supérieur à 0');
    }

    // Règle métier 2 : la catégorie doit être valide
    if (!CATEGORIES_VALIDES.includes(data.category)) {
      throw new ValidationError('Catégorie invalide. Valeurs acceptées : EDR, XDR, SOC');
    }

    return await productRepository.create(data);
  }

  async updateProduct(id, data) {
    // Vérifie que le produit existe avant de modifier
    await productRepository.findById(id);
    return await productRepository.update(id, data);
  }

  async deleteProduct(id) {
    return await productRepository.delete(id);
  }
}

module.exports = new ProductService();
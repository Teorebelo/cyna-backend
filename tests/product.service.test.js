const productService = require('../src/services/product.service');
const productRepository = require('../src/repositories/product.repository');
const { ValidationError } = require('../src/errors/AppError');

jest.mock('../src/repositories/product.repository');

describe('ProductService', () => {

  beforeEach(() => jest.clearAllMocks());

  describe('createProduct', () => {

    test('crée un produit avec des données valides', async () => {
      const fakeProduct = { id: 1, name: 'Cyna EDR', price: 49.99, category: 'EDR' };
      productRepository.create.mockResolvedValue(fakeProduct);

      const result = await productService.createProduct({
        name: 'Cyna EDR',
        description: 'Solution EDR avancée',
        price: 49.99,
        category: 'EDR'
      });

      expect(result).toEqual(fakeProduct);
      expect(productRepository.create).toHaveBeenCalledTimes(1);
    });

    test('rejette un prix négatif', async () => {
      await expect(productService.createProduct({
        name: 'Test',
        description: 'Description test',
        price: -10,
        category: 'EDR'
      })).rejects.toThrow(ValidationError);
    });

    test('rejette une catégorie invalide', async () => {
      await expect(productService.createProduct({
        name: 'Test',
        description: 'Description test',
        price: 49.99,
        category: 'FIREWALL'
      })).rejects.toThrow(ValidationError);
    });

  });

  describe('getProductById', () => {

    test('retourne un produit existant', async () => {
      const fakeProduct = { id: 1, name: 'Cyna EDR' };
      productRepository.findById.mockResolvedValue(fakeProduct);

      const result = await productService.getProductById(1);
      expect(result).toEqual(fakeProduct);
    });

  });

});
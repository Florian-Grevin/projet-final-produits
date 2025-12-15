const productModel = require('../models/product.model');
const { ValidationError, NotFoundError } = require('../errors/ApiError');

class ProductService {
    
    static createProduct(req) {
    const data = req.body;

    if(price <= 0) throw new ValidationError("Le stock ne peut pas être négatif");

    productModel.products.push(data);
    return newProduct;
    }

    static findAll(minPrice = 0) {
    if (!productModel.products || productModel.products.length === 0) {
        throw new NotFoundError("Aucun produit trouvé");
    }

    return productModel.products.filter(p => p.price > minPrice);
    }

    static findById(id) {
    const product = productModel.products.find(p => p.id === Number(id));

    if (!product) {
        throw new NotFoundError("Produit non trouvé");
    }

    return product;
    }
}

module.exports = ProductService;

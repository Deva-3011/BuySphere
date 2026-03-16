/**
 * Products Routes
 * GET /api/products - Get all products (with filtering & pagination)
 * GET /api/products/:id - Get single product
 * GET /api/products/categories - Get all categories
 */

const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  getCategories
} = require('../controllers/productsController');

// Get all products
router.get('/', getAllProducts);

// Get categories
router.get('/categories', getCategories);

// Get product by ID
router.get('/:id', getProductById);

module.exports = router;

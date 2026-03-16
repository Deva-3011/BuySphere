/**
 * Cart Routes (Protected)
 * GET /api/cart - Get user's cart
 * POST /api/cart - Add item to cart
 * PUT /api/cart/:id - Update cart item quantity
 * DELETE /api/cart/:id - Remove item from cart
 * DELETE /api/cart - Clear entire cart
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');

// All cart routes require authentication
router.use(authMiddleware);

// Get cart
router.get('/', getCart);

// Add to cart
router.post('/', addToCart);

// Update cart item
router.put('/:id', updateCartItem);

// Remove from cart
router.delete('/:id', removeFromCart);

// Clear cart
router.delete('/', clearCart);

module.exports = router;

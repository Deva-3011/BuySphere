/**
 * Wishlist Routes
 * GET /api/wishlist - Get user's wishlist
 * POST /api/wishlist - Add product to wishlist
 * DELETE /api/wishlist/:productId - Remove product from wishlist
 * GET /api/wishlist/check/:productId - Check if product is in wishlist
 * POST /api/wishlist/move-to-cart - Move item from wishlist to cart
 */

const express = require('express');
const router = express.Router();
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  checkWishlist,
  moveToCart
} = require('../controllers/wishlistController');
const auth = require('../middleware/authMiddleware');

// All wishlist routes require authentication
router.use(auth);

// Get user's wishlist
router.get('/', getWishlist);

// Check if product is in wishlist
router.get('/check/:productId', checkWishlist);

// Add product to wishlist
router.post('/', addToWishlist);

// Move item from wishlist to cart
router.post('/move-to-cart', moveToCart);

// Remove product from wishlist
router.delete('/:productId', removeFromWishlist);

module.exports = router;

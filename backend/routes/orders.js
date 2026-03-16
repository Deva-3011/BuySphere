/**
 * Orders Routes (Protected)
 * POST /api/orders - Create order from cart
 * GET /api/orders - Get user's order history
 * GET /api/orders/:id - Get order details
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  createOrder,
  getOrders,
  getOrderById
} = require('../controllers/ordersController');

// All order routes require authentication
router.use(authMiddleware);

// Create order
router.post('/', createOrder);

// Get order history
router.get('/', getOrders);

// Get order details
router.get('/:id', getOrderById);

module.exports = router;

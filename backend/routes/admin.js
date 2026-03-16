/**
 * Admin Routes
 * All routes require authentication + admin role
 */

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const {
  getDashboardStats,
  getSalesTrends,
  getBestSellers,
  getAllOrders,
  getOrderDetails,
  updateOrderStatus,
  updatePaymentStatus,
  getRevenueAnalytics,
  getCustomerAnalytics
} = require('../controllers/adminController');

// Apply auth and admin middleware to all routes
router.use(authMiddleware);
router.use(adminMiddleware);

// Dashboard & Statistics
router.get('/dashboard/stats', getDashboardStats);

// Analytics Routes
router.get('/analytics/sales-trends', getSalesTrends);
router.get('/analytics/best-sellers', getBestSellers);
router.get('/analytics/revenue', getRevenueAnalytics);
router.get('/analytics/customers', getCustomerAnalytics);

// Order Management Routes
router.get('/orders', getAllOrders);
router.get('/orders/:id', getOrderDetails);
router.put('/orders/:id/status', updateOrderStatus);
router.put('/orders/:id/payment-status', updatePaymentStatus);

module.exports = router;

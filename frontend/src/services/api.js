/**
 * API Service
 * Centralized Axios configuration for all API calls
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      const message = error.response?.data?.message || 'Session expired';
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Show message and redirect (but not on login/register pages)
      const currentPath = window.location.pathname;
      if (!currentPath.includes('/login') && !currentPath.includes('/register')) {
        alert(`${message}. Please login again.`);
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data)
};

// Products APIs
export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getCategories: () => api.get('/products/categories')
};

// Cart APIs
export const cartAPI = {
  get: () => api.get('/cart'),
  add: (data) => api.post('/cart', data),
  update: (id, data) => api.put(`/cart/${id}`, data),
  remove: (id) => api.delete(`/cart/${id}`),
  clear: () => api.delete('/cart')
};

// Orders APIs
export const ordersAPI = {
  create: (checkoutData) => api.post('/orders', checkoutData),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`)
};

// Wishlist APIs
export const wishlistAPI = {
  get: () => api.get('/wishlist'),
  add: (productId) => api.post('/wishlist', { productId }),
  remove: (productId) => api.delete(`/wishlist/${productId}`),
  moveToCart: (productId) => api.post('/wishlist/move-to-cart', { productId })
};

// Admin APIs
export const adminAPI = {
  // Dashboard & Stats
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  
  // Analytics
  getSalesTrends: (params) => api.get('/admin/analytics/sales-trends', { params }),
  getBestSellers: (params) => api.get('/admin/analytics/best-sellers', { params }),
  getRevenueAnalytics: () => api.get('/admin/analytics/revenue'),
  getCustomerAnalytics: () => api.get('/admin/analytics/customers'),
  
  // Order Management
  getAllOrders: (params) => api.get('/admin/orders', { params }),
  getOrderDetails: (id) => api.get(`/admin/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/admin/orders/${id}/status`, { status }),
  updatePaymentStatus: (id, payment_status) => api.put(`/admin/orders/${id}/payment-status`, { payment_status })
};

export default api;

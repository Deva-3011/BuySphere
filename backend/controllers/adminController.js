/**
 * Admin Controller
 * Handles admin dashboard, analytics, and order management
 */

const db = require('../config/db');

/**
 * Dashboard Statistics
 * GET /api/admin/dashboard/stats
 */
const getDashboardStats = async (req, res) => {
  try {
    // Total Revenue
    const [revenue] = await db.query(
      'SELECT COALESCE(SUM(total_amount), 0) as total_revenue FROM orders WHERE payment_status = "paid"'
    );

    // Total Orders
    const [ordersCount] = await db.query(
      'SELECT COUNT(*) as total_orders FROM orders'
    );

    // Total Customers
    const [customersCount] = await db.query(
      'SELECT COUNT(DISTINCT user_id) as total_customers FROM orders'
    );

    // Pending Orders
    const [pendingOrders] = await db.query(
      'SELECT COUNT(*) as pending_orders FROM orders WHERE status = "pending"'
    );

    // Average Order Value
    const [avgOrder] = await db.query(
      'SELECT COALESCE(AVG(total_amount), 0) as avg_order_value FROM orders WHERE payment_status = "paid"'
    );

    // Today's Revenue
    const [todayRevenue] = await db.query(
      `SELECT COALESCE(SUM(total_amount), 0) as today_revenue 
       FROM orders 
       WHERE DATE(created_at) = CURDATE() AND payment_status = "paid"`
    );

    // This Month's Revenue
    const [monthRevenue] = await db.query(
      `SELECT COALESCE(SUM(total_amount), 0) as month_revenue 
       FROM orders 
       WHERE MONTH(created_at) = MONTH(CURDATE()) 
       AND YEAR(created_at) = YEAR(CURDATE())
       AND payment_status = "paid"`
    );

    // Recent Orders (last 5)
    const [recentOrders] = await db.query(
      `SELECT 
        o.id,
        o.total_amount,
        o.status,
        o.payment_status,
        o.created_at,
        u.name as customer_name,
        u.email as customer_email
      FROM orders o
      INNER JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
      LIMIT 5`
    );

    res.json({
      success: true,
      data: {
        revenue: {
          total: parseFloat(revenue[0].total_revenue).toFixed(2),
          today: parseFloat(todayRevenue[0].today_revenue).toFixed(2),
          month: parseFloat(monthRevenue[0].month_revenue).toFixed(2),
          average: parseFloat(avgOrder[0].avg_order_value).toFixed(2)
        },
        orders: {
          total: ordersCount[0].total_orders,
          pending: pendingOrders[0].pending_orders
        },
        customers: {
          total: customersCount[0].total_customers
        },
        recentOrders
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard statistics'
    });
  }
};

/**
 * Sales Trends
 * GET /api/admin/analytics/sales-trends
 */
const getSalesTrends = async (req, res) => {
  try {
    const { period = 'week' } = req.query; // week, month, year

    let dateFormat, dateGrouping;
    
    switch (period) {
      case 'month':
        dateFormat = '%Y-%m-%d';
        dateGrouping = 'DAY(created_at)';
        break;
      case 'year':
        dateFormat = '%Y-%m';
        dateGrouping = 'MONTH(created_at)';
        break;
      default: // week
        dateFormat = '%Y-%m-%d';
        dateGrouping = 'DATE(created_at)';
    }

    // Get date range based on period
    let dateCondition = '';
    switch (period) {
      case 'month':
        dateCondition = 'WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)';
        break;
      case 'year':
        dateCondition = 'WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 1 YEAR)';
        break;
      default: // week
        dateCondition = 'WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)';
    }

    const [salesData] = await db.query(
      `SELECT 
        DATE_FORMAT(created_at, ?) as date,
        COUNT(*) as order_count,
        SUM(CASE WHEN payment_status = 'paid' THEN total_amount ELSE 0 END) as revenue
      FROM orders
      ${dateCondition}
      GROUP BY DATE_FORMAT(created_at, ?)
      ORDER BY date ASC`,
      [dateFormat, dateFormat]
    );

    res.json({
      success: true,
      data: {
        period,
        trends: salesData.map(item => ({
          date: item.date,
          orderCount: item.order_count,
          revenue: parseFloat(item.revenue).toFixed(2)
        }))
      }
    });
  } catch (error) {
    console.error('Sales trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sales trends'
    });
  }
};

/**
 * Best Selling Products
 * GET /api/admin/analytics/best-sellers
 */
const getBestSellers = async (req, res) => {
  try {
    const { limit = 10, sortBy = 'quantity' } = req.query; // quantity or revenue

    const orderBy = sortBy === 'revenue' 
      ? 'total_revenue DESC' 
      : 'total_quantity DESC';

    const [products] = await db.query(
      `SELECT 
        p.id,
        p.name,
        p.category,
        p.price,
        p.image_url,
        SUM(oi.quantity) as total_quantity,
        SUM(oi.quantity * oi.price_at_purchase) as total_revenue,
        COUNT(DISTINCT oi.order_id) as order_count
      FROM order_items oi
      INNER JOIN products p ON oi.product_id = p.id
      INNER JOIN orders o ON oi.order_id = o.id
      WHERE o.payment_status = 'paid'
      GROUP BY p.id, p.name, p.category, p.price, p.image_url
      ORDER BY ${orderBy}
      LIMIT ?`,
      [parseInt(limit)]
    );

    res.json({
      success: true,
      data: products.map((product, index) => ({
        rank: index + 1,
        ...product,
        total_revenue: parseFloat(product.total_revenue).toFixed(2)
      }))
    });
  } catch (error) {
    console.error('Best sellers error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching best sellers'
    });
  }
};

/**
 * Get All Orders (Admin)
 * GET /api/admin/orders
 */
const getAllOrders = async (req, res) => {
  try {
    const { 
      status, 
      payment_status, 
      page = 1, 
      limit = 20,
      search 
    } = req.query;

    const offset = (page - 1) * limit;
    
    // Build WHERE clause
    let whereConditions = [];
    let queryParams = [];

    if (status) {
      whereConditions.push('o.status = ?');
      queryParams.push(status);
    }

    if (payment_status) {
      whereConditions.push('o.payment_status = ?');
      queryParams.push(payment_status);
    }

    if (search) {
      whereConditions.push('(u.name LIKE ? OR u.email LIKE ? OR o.id = ?)');
      queryParams.push(`%${search}%`, `%${search}%`, search);
    }

    const whereClause = whereConditions.length > 0 
      ? 'WHERE ' + whereConditions.join(' AND ') 
      : '';

    // Get total count
    const [countResult] = await db.query(
      `SELECT COUNT(*) as total FROM orders o
       INNER JOIN users u ON o.user_id = u.id
       ${whereClause}`,
      queryParams
    );

    // Get orders
    const [orders] = await db.query(
      `SELECT 
        o.id,
        o.user_id,
        o.total_amount,
        o.status,
        o.payment_status,
        o.shipping_address,
        o.shipping_city,
        o.shipping_state,
        o.shipping_zip,
        o.phone,
        o.payment_method,
        o.created_at,
        o.updated_at,
        u.name as customer_name,
        u.email as customer_email
      FROM orders o
      INNER JOIN users u ON o.user_id = u.id
      ${whereClause}
      ORDER BY o.created_at DESC
      LIMIT ? OFFSET ?`,
      [...queryParams, parseInt(limit), offset]
    );

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders'
    });
  }
};

/**
 * Get Order Details (Admin)
 * GET /api/admin/orders/:id
 */
const getOrderDetails = async (req, res) => {
  try {
    const { id } = req.params;

    // Get order with customer details
    const [orders] = await db.query(
      `SELECT 
        o.*,
        u.name as customer_name,
        u.email as customer_email
      FROM orders o
      INNER JOIN users u ON o.user_id = u.id
      WHERE o.id = ?`,
      [id]
    );

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Get order items
    const [items] = await db.query(
      `SELECT 
        oi.id,
        oi.product_id,
        oi.quantity,
        oi.price_at_purchase,
        p.name as product_name,
        p.image_url,
        p.category,
        (oi.quantity * oi.price_at_purchase) as subtotal
      FROM order_items oi
      INNER JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?`,
      [id]
    );

    res.json({
      success: true,
      data: {
        order: orders[0],
        items
      }
    });
  } catch (error) {
    console.error('Get order details error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order details'
    });
  }
};

/**
 * Update Order Status
 * PUT /api/admin/orders/:id/status
 */
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }

    // Check if order exists
    const [orders] = await db.query('SELECT id FROM orders WHERE id = ?', [id]);
    
    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Update status
    await db.query(
      'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, id]
    );

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: { id, status }
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating order status'
    });
  }
};

/**
 * Update Payment Status
 * PUT /api/admin/orders/:id/payment-status
 */
const updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { payment_status } = req.body;

    const validStatuses = ['pending', 'paid', 'failed', 'refunded'];
    
    if (!validStatuses.includes(payment_status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status value'
      });
    }

    // Check if order exists
    const [orders] = await db.query('SELECT id FROM orders WHERE id = ?', [id]);
    
    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Update payment status
    await db.query(
      'UPDATE orders SET payment_status = ?, updated_at = NOW() WHERE id = ?',
      [payment_status, id]
    );

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      data: { id, payment_status }
    });
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating payment status'
    });
  }
};

/**
 * Revenue Analytics
 * GET /api/admin/analytics/revenue
 */
const getRevenueAnalytics = async (req, res) => {
  try {
    // Revenue by month (last 12 months)
    const [monthlyRevenue] = await db.query(
      `SELECT 
        DATE_FORMAT(created_at, '%Y-%m') as month,
        COUNT(*) as order_count,
        SUM(CASE WHEN payment_status = 'paid' THEN total_amount ELSE 0 END) as revenue
      FROM orders
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month ASC`
    );

    // Revenue by category
    const [categoryRevenue] = await db.query(
      `SELECT 
        p.category,
        SUM(oi.quantity * oi.price_at_purchase) as revenue,
        SUM(oi.quantity) as total_sold
      FROM order_items oi
      INNER JOIN products p ON oi.product_id = p.id
      INNER JOIN orders o ON oi.order_id = o.id
      WHERE o.payment_status = 'paid'
      GROUP BY p.category
      ORDER BY revenue DESC`
    );

    // Revenue by payment method
    const [paymentMethodRevenue] = await db.query(
      `SELECT 
        payment_method,
        COUNT(*) as order_count,
        SUM(total_amount) as revenue
      FROM orders
      WHERE payment_status = 'paid'
      GROUP BY payment_method
      ORDER BY revenue DESC`
    );

    res.json({
      success: true,
      data: {
        monthlyRevenue: monthlyRevenue.map(item => ({
          ...item,
          revenue: parseFloat(item.revenue).toFixed(2)
        })),
        categoryRevenue: categoryRevenue.map(item => ({
          ...item,
          revenue: parseFloat(item.revenue).toFixed(2)
        })),
        paymentMethodRevenue: paymentMethodRevenue.map(item => ({
          ...item,
          revenue: parseFloat(item.revenue).toFixed(2)
        }))
      }
    });
  } catch (error) {
    console.error('Revenue analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching revenue analytics'
    });
  }
};

/**
 * Customer Analytics
 * GET /api/admin/analytics/customers
 */
const getCustomerAnalytics = async (req, res) => {
  try {
    // Top customers by order count
    const [topCustomers] = await db.query(
      `SELECT 
        u.id,
        u.name,
        u.email,
        COUNT(o.id) as order_count,
        SUM(CASE WHEN o.payment_status = 'paid' THEN o.total_amount ELSE 0 END) as total_spent
      FROM users u
      INNER JOIN orders o ON u.id = o.user_id
      WHERE u.role = 'user'
      GROUP BY u.id, u.name, u.email
      ORDER BY total_spent DESC
      LIMIT 10`
    );

    // New customers by month
    const [newCustomers] = await db.query(
      `SELECT 
        DATE_FORMAT(created_at, '%Y-%m') as month,
        COUNT(*) as new_customers
      FROM users
      WHERE role = 'user'
      AND created_at >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
      GROUP BY DATE_FORMAT(created_at, '%Y-%m')
      ORDER BY month ASC`
    );

    res.json({
      success: true,
      data: {
        topCustomers: topCustomers.map(customer => ({
          ...customer,
          total_spent: parseFloat(customer.total_spent).toFixed(2)
        })),
        newCustomers
      }
    });
  } catch (error) {
    console.error('Customer analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching customer analytics'
    });
  }
};

module.exports = {
  getDashboardStats,
  getSalesTrends,
  getBestSellers,
  getAllOrders,
  getOrderDetails,
  updateOrderStatus,
  updatePaymentStatus,
  getRevenueAnalytics,
  getCustomerAnalytics
};

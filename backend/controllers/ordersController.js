/**
 * Orders Controller
 * Handles order creation and history
 */

const db = require('../config/db');

// Create order from cart
const createOrder = async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    const userId = req.user.userId;
    const { address, city, state, zip, phone, paymentMethod } = req.body;

    // Validate required fields
    if (!address || !city || !state || !zip || !phone || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'All shipping and payment details are required'
      });
    }

    await connection.beginTransaction();

    // Get cart items with product details
    const [cartItems] = await connection.query(
      `SELECT 
        c.id as cart_id,
        c.product_id,
        c.quantity,
        p.price,
        p.stock,
        p.name
      FROM cart c
      INNER JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?`,
      [userId]
    );

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Verify stock availability
    for (const item of cartItems) {
      if (item.stock < item.quantity) {
        await connection.rollback();
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.name}`
        });
      }
    }

    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (parseFloat(item.price) * item.quantity);
    }, 0);

    // Create order
    const [orderResult] = await connection.query(
      `INSERT INTO orders 
       (user_id, total_amount, status, shipping_address, shipping_city, shipping_state, shipping_zip, phone, payment_method) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, total, 'pending', address, city, state, zip, phone, paymentMethod]
    );

    const orderId = orderResult.insertId;

    // Create order items
    for (const item of cartItems) {
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price]
      );

      // Update product stock
      await connection.query(
        'UPDATE products SET stock = stock - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await connection.query('DELETE FROM cart WHERE user_id = ?', [userId]);

    await connection.commit();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: {
        orderId,
        total: total.toFixed(2)
      }
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating order'
    });
  } finally {
    connection.release();
  }
};

// Get user's order history
const getOrders = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get all orders for the user
    const [orders] = await db.query(
      `SELECT 
        o.id,
        o.total_amount,
        o.status,
        o.created_at,
        o.shipping_address,
        o.shipping_city,
        o.shipping_state,
        o.shipping_zip,
        o.phone,
        o.payment_method
      FROM orders o
      WHERE o.user_id = ?
      ORDER BY o.created_at DESC`,
      [userId]
    );

    // Get order items with product details for each order
    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const [items] = await db.query(
          `SELECT 
            oi.quantity,
            oi.price_at_purchase,
            p.id as product_id,
            p.name,
            p.image_url,
            (oi.quantity * oi.price_at_purchase) as subtotal
          FROM order_items oi
          INNER JOIN products p ON oi.product_id = p.id
          WHERE oi.order_id = ?`,
          [order.id]
        );

        return {
          ...order,
          items,
          item_count: items.length
        };
      })
    );

    res.json({
      success: true,
      data: ordersWithItems
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching orders'
    });
  }
};

// Get order details
const getOrderById = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    // Get order
    const [orders] = await db.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [id, userId]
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
        oi.quantity,
        oi.price_at_purchase,
        p.name,
        p.image_url,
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
    console.error('Get order error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching order details'
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};

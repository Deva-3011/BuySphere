/**
 * Admin Orders Management Page
 * View and manage all orders with status updates
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    payment_status: '',
    search: '',
    page: 1
  });
  const [pagination, setPagination] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, [filters]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getAllOrders(filters);
      setOrders(response.data.data.orders);
      setPagination(response.data.data.pagination);
    } catch (err) {
      console.error('Error fetching orders:', err);
      if (err.response?.status === 403) {
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
      page: 1
    });
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
  };

  const viewOrderDetails = async (orderId) => {
    try {
      const response = await adminAPI.getOrderDetails(orderId);
      setSelectedOrder(response.data.data);
      setShowModal(true);
    } catch (err) {
      console.error('Error fetching order details:', err);
      alert('Failed to load order details');
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await adminAPI.updateOrderStatus(orderId, status);
      alert('Order status updated successfully!');
      fetchOrders();
      if (selectedOrder?.order?.id === orderId) {
        viewOrderDetails(orderId);
      }
    } catch (err) {
      console.error('Error updating order status:', err);
      alert('Failed to update order status');
    }
  };

  const updatePaymentStatus = async (orderId, payment_status) => {
    try {
      await adminAPI.updatePaymentStatus(orderId, payment_status);
      alert('Payment status updated successfully!');
      fetchOrders();
      if (selectedOrder?.order?.id === orderId) {
        viewOrderDetails(orderId);
      }
    } catch (err) {
      console.error('Error updating payment status:', err);
      alert('Failed to update payment status');
    }
  };

  return (
    <AdminLayout>
      <h1 style={{ marginBottom: '30px', color: '#2c3e50' }}>Order Management</h1>

      <div className="data-table-container">
        <div className="table-header">
          <h2>All Orders</h2>
          <div className="table-filters">
            <input
              type="text"
              name="search"
              placeholder="Search by customer or order ID..."
              value={filters.search}
              onChange={handleFilterChange}
              style={{ minWidth: '250px' }}
            />
            <select name="status" value={filters.status} onChange={handleFilterChange}>
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select name="payment_status" value={filters.payment_status} onChange={handleFilterChange}>
              <option value="">All Payment Status</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading orders...</div>
        ) : orders.length > 0 ? (
          <>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td style={{ fontWeight: '600' }}>#{order.id}</td>
                    <td>
                      <div>
                        <div style={{ fontWeight: '600' }}>{order.customer_name}</div>
                        <div style={{ fontSize: '0.85rem', color: '#999' }}>{order.customer_email}</div>
                      </div>
                    </td>
                    <td style={{ fontWeight: '600' }}>${parseFloat(order.total_amount).toFixed(2)}</td>
                    <td>
                      <span className={`status-badge ${order.status}`}>{order.status}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${order.payment_status}`}>{order.payment_status}</span>
                    </td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="action-btn view"
                        onClick={() => viewOrderDetails(order.id)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {pagination && pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                >
                  Previous
                </button>
                <span>
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>No orders found</p>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
          onClick={() => setShowModal(false)}
        >
          <div 
            style={{
              background: 'white',
              borderRadius: '10px',
              maxWidth: '900px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto',
              padding: '30px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Order Details #{selectedOrder.order.id}</h2>
              <button 
                onClick={() => setShowModal(false)}
                style={{ fontSize: '1.5rem', border: 'none', background: 'none', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>

            <div className="order-section">
              <h3>Customer Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Name</label>
                  <p>{selectedOrder.order.customer_name}</p>
                </div>
                <div className="info-item">
                  <label>Email</label>
                  <p>{selectedOrder.order.customer_email}</p>
                </div>
                <div className="info-item">
                  <label>Phone</label>
                  <p>{selectedOrder.order.phone}</p>
                </div>
              </div>
            </div>

            <div className="order-section">
              <h3>Shipping Address</h3>
              <p>{selectedOrder.order.shipping_address}</p>
              <p>{selectedOrder.order.shipping_city}, {selectedOrder.order.shipping_state} {selectedOrder.order.shipping_zip}</p>
            </div>

            <div className="order-section">
              <h3>Order Items</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.product_name}</td>
                      <td>{item.quantity}</td>
                      <td>${parseFloat(item.price_at_purchase).toFixed(2)}</td>
                      <td>${parseFloat(item.subtotal).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ textAlign: 'right', marginTop: '15px', fontSize: '1.2rem', fontWeight: 'bold' }}>
                Total: ${parseFloat(selectedOrder.order.total_amount).toFixed(2)}
              </div>
            </div>

            <div className="order-section">
              <h3>Update Order Status</h3>
              <div className="status-update-form">
                <select
                  value={selectedOrder.order.status}
                  onChange={(e) => updateOrderStatus(selectedOrder.order.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="order-section">
              <h3>Update Payment Status</h3>
              <div className="status-update-form">
                <select
                  value={selectedOrder.order.payment_status}
                  onChange={(e) => updatePaymentStatus(selectedOrder.order.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="paid">Paid</option>
                  <option value="failed">Failed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;

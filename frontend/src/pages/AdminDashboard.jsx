/**
 * Admin Dashboard - Main Overview
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboardStats();
      setStats(response.data.data);
      setError('');
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError('Failed to load dashboard statistics');
      if (err.response?.status === 403) {
        navigate('/admin/login');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="loading-state">Loading dashboard...</div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <div className="error-message">{error}</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <h1 style={{ marginBottom: '30px', color: '#2c3e50' }}>Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">💰</div>
          <h3>Total Revenue</h3>
          <p className="stat-value">${stats?.revenue?.total || '0.00'}</p>
          <p className="stat-subtext">Today: ${stats?.revenue?.today || '0.00'}</p>
        </div>

        <div className="stat-card orders">
          <div className="stat-icon">📦</div>
          <h3>Total Orders</h3>
          <p className="stat-value">{stats?.orders?.total || 0}</p>
          <p className="stat-subtext">Pending: {stats?.orders?.pending || 0}</p>
        </div>

        <div className="stat-card customers">
          <div className="stat-icon">👥</div>
          <h3>Total Customers</h3>
          <p className="stat-value">{stats?.customers?.total || 0}</p>
          <p className="stat-subtext">Unique customers</p>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <h3>Average Order Value</h3>
          <p className="stat-value">${stats?.revenue?.average || '0.00'}</p>
          <p className="stat-subtext">Per paid order</p>
        </div>
      </div>

      {/* Monthly Revenue */}
      <div className="data-table-container">
        <div className="table-header">
          <h2>Monthly Performance</h2>
        </div>
        <div style={{ padding: '25px' }}>
          <div className="info-grid">
            <div className="info-item">
              <label>This Month Revenue</label>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                ${stats?.revenue?.month || '0.00'}
              </p>
            </div>
            <div className="info-item">
              <label>Today's Revenue</label>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3498db' }}>
                ${stats?.revenue?.today || '0.00'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="data-table-container">
        <div className="table-header">
          <h2>Recent Orders</h2>
          <button 
            className="action-btn view"
            onClick={() => navigate('/admin/orders')}
          >
            View All Orders
          </button>
        </div>
        
        {stats?.recentOrders?.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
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
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p>No orders yet</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;

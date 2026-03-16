/**
 * Admin Analytics Page
 * Sales trends, best sellers, and revenue analytics
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { adminAPI } from '../services/api';
import './AdminDashboard.css';

const AdminAnalytics = () => {
  const navigate = useNavigate();
  const [bestSellers, setBestSellers] = useState([]);
  const [salesTrends, setSalesTrends] = useState([]);
  const [revenueAnalytics, setRevenueAnalytics] = useState(null);
  const [customerAnalytics, setCustomerAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trendPeriod, setTrendPeriod] = useState('week');
  const [sortBy, setSortBy] = useState('quantity');

  useEffect(() => {
    fetchAllAnalytics();
  }, [trendPeriod, sortBy]);

  const fetchAllAnalytics = async () => {
    try {
      setLoading(true);
      const [bestSellersRes, trendsRes, revenueRes, customerRes] = await Promise.all([
        adminAPI.getBestSellers({ sortBy, limit: 10 }),
        adminAPI.getSalesTrends({ period: trendPeriod }),
        adminAPI.getRevenueAnalytics(),
        adminAPI.getCustomerAnalytics()
      ]);

      setBestSellers(bestSellersRes.data.data);
      setSalesTrends(trendsRes.data.data.trends);
      setRevenueAnalytics(revenueRes.data.data);
      setCustomerAnalytics(customerRes.data.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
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
        <div className="loading-state">Loading analytics...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <h1 style={{ marginBottom: '30px', color: '#2c3e50' }}>Sales Analytics</h1>

      {/* Best Sellers */}
      <div className="data-table-container" style={{ marginBottom: '30px' }}>
        <div className="table-header">
          <h2>🏆 Best Selling Products</h2>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '5px', border: '1px solid #ddd' }}
          >
            <option value="quantity">Sort by Quantity</option>
            <option value="revenue">Sort by Revenue</option>
          </select>
        </div>
        
        {bestSellers.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Product</th>
                <th>Category</th>
                <th>Quantity Sold</th>
                <th>Total Revenue</th>
                <th>Order Count</th>
              </tr>
            </thead>
            <tbody>
              {bestSellers.map((product) => (
                <tr key={product.id}>
                  <td>
                    <span style={{ 
                      fontSize: '1.2rem', 
                      fontWeight: 'bold',
                      color: product.rank <= 3 ? '#f39c12' : '#666'
                    }}>
                      #{product.rank}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {product.image_url && (
                        <img 
                          src={product.image_url} 
                          alt={product.name}
                          style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '5px' }}
                        />
                      )}
                      <div>
                        <div style={{ fontWeight: '600' }}>{product.name}</div>
                        <div style={{ fontSize: '0.85rem', color: '#999' }}>${product.price}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="status-badge" style={{ background: '#e8f4f8', color: '#0c5460' }}>
                      {product.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600', fontSize: '1.1rem' }}>{product.total_quantity}</td>
                  <td style={{ fontWeight: '600', color: '#27ae60', fontSize: '1.1rem' }}>
                    ${product.total_revenue}
                  </td>
                  <td>{product.order_count} orders</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📊</div>
            <p>No sales data available</p>
          </div>
        )}
      </div>

      {/* Sales Trends */}
      <div className="data-table-container" style={{ marginBottom: '30px' }}>
        <div className="table-header">
          <h2>📈 Sales Trends</h2>
          <select 
            value={trendPeriod} 
            onChange={(e) => setTrendPeriod(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '5px', border: '1px solid #ddd' }}
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="year">Last 12 Months</option>
          </select>
        </div>
        
        {salesTrends.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Orders</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {salesTrends.map((trend, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: '600' }}>{trend.date}</td>
                  <td>{trend.orderCount} orders</td>
                  <td style={{ fontWeight: '600', color: '#27ae60' }}>${trend.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📉</div>
            <p>No sales data for this period</p>
          </div>
        )}
      </div>

      {/* Revenue by Category */}
      <div className="data-table-container" style={{ marginBottom: '30px' }}>
        <div className="table-header">
          <h2>💰 Revenue by Category</h2>
        </div>
        
        {revenueAnalytics?.categoryRevenue?.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Total Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {revenueAnalytics.categoryRevenue.map((cat, index) => (
                <tr key={index}>
                  <td>
                    <span className="status-badge" style={{ background: '#e8f4f8', color: '#0c5460' }}>
                      {cat.category}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>{cat.total_sold} items</td>
                  <td style={{ fontWeight: '600', color: '#27ae60', fontSize: '1.1rem' }}>
                    ${cat.revenue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <p>No category data available</p>
          </div>
        )}
      </div>

      {/* Top Customers */}
      <div className="data-table-container">
        <div className="table-header">
          <h2>👑 Top Customers</h2>
        </div>
        
        {customerAnalytics?.topCustomers?.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total Orders</th>
                <th>Total Spent</th>
              </tr>
            </thead>
            <tbody>
              {customerAnalytics.topCustomers.map((customer, index) => (
                <tr key={customer.id}>
                  <td>
                    <span style={{ 
                      fontSize: '1.2rem', 
                      fontWeight: 'bold',
                      color: index < 3 ? '#f39c12' : '#666'
                    }}>
                      #{index + 1}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600' }}>{customer.name}</td>
                  <td style={{ color: '#666' }}>{customer.email}</td>
                  <td>{customer.order_count} orders</td>
                  <td style={{ fontWeight: '600', color: '#27ae60', fontSize: '1.1rem' }}>
                    ${customer.total_spent}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">👥</div>
            <p>No customer data available</p>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;

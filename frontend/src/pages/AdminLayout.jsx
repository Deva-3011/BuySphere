/**
 * Admin Layout Component
 * Provides sidebar navigation and common layout for all admin pages
 */

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>🛍️ BuySphere Admin</h2>
        <nav>
          <ul className="admin-nav">
            <li>
              <NavLink to="/admin/dashboard">
                <span>📊</span>
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/orders">
                <span>📦</span>
                <span>Orders</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/analytics">
                <span>📈</span>
                <span>Analytics</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/">
                <span>🏠</span>
                <span>View Store</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="admin-content">
        <div className="admin-header">
          <h1>Admin Panel</h1>
          <div className="admin-user">
            <span>Welcome, {user?.name || 'Admin'}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
        
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;

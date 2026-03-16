# 🎯 BuySphere Admin Panel - Quick Reference

## 🔑 Admin Login Credentials

```
Email: admin@buysphere.com
Password: Admin@123
```

**Admin Login URL**: `http://localhost:5173/admin/login`

---

## 📋 Admin Panel Structure

```
/admin/login        → Admin Login Page
/admin/dashboard    → Main Dashboard with Stats
/admin/orders       → Order Management
/admin/analytics    → Sales & Customer Analytics
```

---

## 🚀 Quick Start

### 1. Run Database Migration (First Time Only)
```bash
cd backend
node run-migration.js
```

### 2. Create Admin User (First Time Only)
```bash
cd backend
node create-admin-user.js
```

### 3. Start Backend
```bash
cd backend
npm start
```

### 4. Start Frontend
```bash
cd frontend
npm run dev
```

### 5. Access Admin Panel
Navigate to: `http://localhost:5173/admin/login`

---

## 📊 Dashboard Features

### Statistics Overview
- **Total Revenue**: All-time revenue from paid orders
- **Total Orders**: Count of all orders with pending count
- **Total Customers**: Unique customer count
- **Average Order Value**: Average revenue per order

### Recent Orders
- View last 5 orders
- Quick status overview
- Click "View All Orders" for full order management

---

## 📦 Order Management

### View All Orders
- **Search**: Search by customer name, email, or order ID
- **Filter by Status**: pending, processing, shipped, delivered, cancelled
- **Filter by Payment**: pending, paid, failed, refunded
- **Pagination**: Navigate through orders

### Order Details
Click "View Details" on any order to:
- See customer information
- View shipping address
- See all order items
- Update order status
- Update payment status

### Order Status Workflow
```
pending → processing → shipped → delivered
              ↓
          cancelled
```

### Payment Status Options
- **Pending**: Payment not yet received
- **Paid**: Payment confirmed
- **Failed**: Payment attempt failed
- **Refunded**: Money returned to customer

---

## 📈 Analytics Features

### Best Sellers
- **Sort by Quantity**: Most sold items by units
- **Sort by Revenue**: Highest revenue products
- **Top 10**: Shows top 10 performing products
- **Details**: Product name, category, quantity, revenue, order count

### Sales Trends
- **Last 7 Days**: Daily sales performance
- **Last 30 Days**: Monthly trend
- **Last 12 Months**: Yearly overview
- **Metrics**: Order count and revenue per period

### Revenue Analytics
- **Monthly Revenue**: Revenue for last 12 months
- **Category Revenue**: Revenue breakdown by product category
- **Payment Method Revenue**: Revenue by payment type

### Top Customers
- **By Spending**: Top 10 customers by total amount spent
- **Order Count**: Number of orders per customer
- **Total Spent**: Lifetime value of customer

---

## 🎨 Admin UI Components

### Status Badges
Orders and payments are color-coded:
- 🟡 **Pending**: Yellow
- 🔵 **Processing**: Blue  
- 🔷 **Shipped**: Cyan
- 🟢 **Delivered/Paid**: Green
- 🔴 **Cancelled/Failed**: Red
- ⚪ **Refunded**: Gray

### Navigation Sidebar
- 📊 Dashboard
- 📦 Orders
- 📈 Analytics
- 🏠 View Store (return to customer view)

---

## 🛠️ API Endpoints

### Dashboard & Stats
```
GET /api/admin/dashboard/stats
```

### Analytics
```
GET /api/admin/analytics/sales-trends?period=week|month|year
GET /api/admin/analytics/best-sellers?sortBy=quantity|revenue&limit=10
GET /api/admin/analytics/revenue
GET /api/admin/analytics/customers
```

### Order Management
```
GET /api/admin/orders?status=&payment_status=&search=&page=1
GET /api/admin/orders/:id
PUT /api/admin/orders/:id/status
PUT /api/admin/orders/:id/payment-status
```

---

## 🔐 Security

- All admin routes require authentication token
- Admin middleware validates user role
- Non-admin users get 403 Forbidden
- Automatic logout on token expiration

---

## 💡 Usage Tips

### For Testing
1. Create test orders as regular user
2. Login to admin panel
3. Practice updating order statuses
4. View analytics with real data

### Best Practices
1. Update order status as orders progress
2. Mark payments as "paid" after confirmation
3. Use "processing" status to track preparation
4. Use "shipped" status when order dispatched
5. Mark as "delivered" after confirmation

### Customer Experience
When you update order status:
- Customer can see updated status in "My Orders"
- Status changes reflect immediately
- Payment status helps track transactions

---

## 🐛 Common Issues

### Can't access admin panel
✅ Make sure you're using admin credentials
✅ Check that migration was run
✅ Verify admin user was created

### No orders showing
✅ Create test orders as a customer first
✅ Check backend is running
✅ Verify database connection

### Analytics empty
✅ Need orders with payment_status='paid' for revenue
✅ Need completed orders for best sellers
✅ Check order_items exist in database

---

## 📱 Responsive Design

Admin panel is responsive and works on:
- 💻 Desktop (optimized)
- 📱 Tablet (functional)
- 📱 Mobile (basic support)

---

## 🎯 Key Features Summary

✅ Secure admin login (separate from customer login)
✅ Real-time dashboard statistics
✅ Complete order management system
✅ Order status updates (5 states)
✅ Payment status tracking (4 states)
✅ Sales analytics and trends
✅ Best seller rankings
✅ Customer analytics
✅ Revenue breakdown by category
✅ Search and filter orders
✅ Pagination for large datasets
✅ Modal dialogs for order details
✅ Clean, professional UI

---

## 📞 Support

For issues or questions about the admin panel:
1. Check [ADMIN_PANEL_SETUP.md](ADMIN_PANEL_SETUP.md) for detailed documentation
2. Review the troubleshooting section
3. Check backend console for errors
4. Verify database schema is up to date

---

**Admin Panel Version**: 1.0.0  
**Last Updated**: March 8, 2026  
**Status**: ✅ Production Ready

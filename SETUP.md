# 🚀 BuySphere Quick Setup Guide

Follow these steps to get BuySphere up and running on your local machine.

## ⚡ Quick Start (5 Minutes)

### Step 1: Database Setup
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE buysphere;
exit;

# Import schema and sample data
mysql -u root -p buysphere < database/schema.sql
mysql -u root -p buysphere < database/seed.sql
```

### Step 2: Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Edit .env with your MySQL credentials
# Update DB_PASSWORD with your MySQL password

# Start backend server
npm run dev
```

**Backend should now be running on http://localhost:5000** ✅

### Step 3: Frontend Setup
```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Start frontend dev server
npm run dev
```

**Frontend should now be running on http://localhost:5173** ✅

---

## 🧪 Test the Application

### 1. Create a User Account
- Navigate to http://localhost:5173
- Click "Sign Up"
- Fill in your details
- Register successfully

### 2. Browse Products
- You'll see 20 sample products
- Try the search and category filters
- Click on products to view details

### 3. Test the State-Persistent Cart
- Add products to cart
- View cart page
- Close browser / refresh page
- **Your cart persists!** ✨

### 4. Complete an Order
- Go to cart
- Click "Proceed to Checkout"
- View your order in "Orders" page

---

## 🔧 Troubleshooting

### Backend won't start?
- ✅ Check if MySQL is running
- ✅ Verify database credentials in `.env`
- ✅ Ensure port 5000 is not in use
- ✅ Check MySQL user permissions

### Frontend shows errors?
- ✅ Ensure backend is running first
- ✅ Check if port 5173 is available
- ✅ Clear browser cache
- ✅ Check browser console for errors

### Can't connect to database?
```bash
# Test MySQL connection
mysql -u root -p
# If it works, check your .env file
```

### Port already in use?
```bash
# Windows: Find and kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change port in .env (backend) and vite.config.js (frontend)
```

---

## 📦 Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Files will be in dist/ folder
# Deploy to Vercel, Netlify, or any static host
```

---

## 🎯 What to Try

1. **Cart Persistence Test:**
   - Login → Add items → Logout → Login again → Cart still there! ✨

2. **Multi-device Test:**
   - Login on two different browsers with same account
   - Cart syncs across both!

3. **Stock Management:**
   - Add all available stock to cart
   - Try adding more → Should show "Insufficient stock"

4. **Search & Filter:**
   - Search for "phone"
   - Filter by "Electronics"
   - Test pagination

---

## 💡 Default Test Credentials

After registering, you can use your own credentials. The system uses bcrypt for secure password hashing, so there are no default users.

---

## 🌐 API Health Check

Test if backend is running:
```bash
# Open in browser or curl
http://localhost:5000/api/health
```

Should return:
```json
{
  "success": true,
  "message": "BuySphere API is running"
}
```

---

## 📚 Next Steps

1. Explore the codebase
2. Read API documentation in README.md
3. Customize branding and colors
4. Add your own products
5. Deploy to production

---

## 🆘 Need Help?

Check the main README.md for:
- Full API documentation
- Architecture details
- Database schema
- Security features

---

**Happy coding! 🛍️**

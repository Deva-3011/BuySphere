# 🛍 BuySphere

### _"Never Lose What You Love."_

<div align="center">
  <img src="assets/logo.svg" alt="BuySphere Logo" width="200"/>
</div>

---

## 📖 Overview

**BuySphere** is a modern, full-stack e-commerce web application featuring a **state-persistent cart system**. Built with industry best practices, this platform ensures users never lose their shopping cart items—even after logout, page refresh, or browser closure.

This project demonstrates internship-level full-stack development with clean architecture, RESTful APIs, and a professional SaaS aesthetic.

---

## ✨ Key Features

### 🔐 **Authentication System**
- User registration and login
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and API endpoints

### 🛒 **State-Persistent Cart (Core Feature)**
- Cart stored in MySQL database
- Linked to authenticated user ID
- Persists across:
  - Page refreshes
  - Browser sessions
  - User logout/login cycles
- Real-time synchronization between frontend and backend

### 📦 **Product Management**
- Product listing with pagination
- Category filtering
- Search functionality
- Product detail views
- Stock management

### 🧾 **Order System**
- Checkout process
- Order history
- Order tracking
- Automated inventory updates

### 🎨 **Modern UI/UX**
- Fully responsive (mobile-first design)
- Clean, minimalist interface
- Smooth animations and transitions
- Loading states and error handling
- Toast notifications

---

## 🧱 Tech Stack

### **Frontend**
- **React.js** - UI library with functional components and hooks
- **React Router** - Client-side routing
- **Context API** - Global state management (Auth & Cart)
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling with CSS variables
- **Vite** - Fast build tool and dev server

### **Backend**
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL** - Relational database
- **JWT** - Token-based authentication
- **bcrypt** - Password hashing
- **MVC Architecture** - Clean code organization

### **Development Tools**
- **Git** - Version control
- **nodemon** - Auto-restart during development
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

---

## 📂 Project Structure

```
BuySphere/
├── backend/                    # Node.js + Express API
│   ├── config/
│   │   └── db.js              # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── cartController.js  # Cart operations
│   │   ├── ordersController.js # Order management
│   │   └── productsController.js # Product operations
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verification
│   │   └── errorHandler.js    # Error handling
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── cart.js            # Cart routes
│   │   ├── orders.js          # Order routes
│   │   └── products.js        # Product routes
│   ├── .env.example           # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Main server file
│
├── frontend/                  # React application
│   ├── public/
│   │   └── favicon.svg        # Browser favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── CartItem.jsx   # Cart item component
│   │   │   ├── CartItem.css
│   │   │   ├── Navbar.jsx     # Navigation bar
│   │   │   ├── Navbar.css
│   │   │   ├── ProductCard.jsx # Product display card
│   │   │   └── ProductCard.css
│   │   ├── context/
│   │   │   ├── AuthContext.jsx # Authentication context
│   │   │   └── CartContext.jsx # Cart state context
│   │   ├── pages/
│   │   │   ├── Home.jsx       # Product listing page
│   │   │   ├── Home.css
│   │   │   ├── Login.jsx      # Login page
│   │   │   ├── Register.jsx   # Registration page
│   │   │   ├── Auth.css       # Auth pages styles
│   │   │   ├── Cart.jsx       # Shopping cart page
│   │   │   ├── Cart.css
│   │   │   ├── Orders.jsx     # Order history page
│   │   │   └── Orders.css
│   │   ├── services/
│   │   │   └── api.js         # Axios API configuration
│   │   ├── App.jsx            # Main app component
│   │   ├── App.css
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── database/
│   ├── schema.sql             # Database schema
│   └── seed.sql               # Sample product data
│
├── assets/                    # Branding materials
│   ├── logo.svg               # Main logo
│   ├── logo-horizontal.svg    # Horizontal variant
│   ├── logo-dark.svg          # Dark mode version
│   └── favicon.svg            # Favicon
│
└── README.md                  # This file
```

---

## 🗄 Database Schema

### **Users Table**
```sql
id, name, email, password_hash, created_at
```

### **Products Table**
```sql
id, name, description, price, stock, image_url, category, created_at
```

### **Cart Table** _(State-Persistent)_
```sql
id, user_id (FK), product_id (FK), quantity, created_at, updated_at
```

### **Orders Table**
```sql
id, user_id (FK), total_amount, status, created_at
```

### **Order Items Table**
```sql
id, order_id (FK), product_id (FK), quantity, price_at_purchase
```

---

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### **1. Clone the Repository**
```bash
cd "Full Stack_Responsive E-commere Interface/BuySphere"
```

### **2. Setup Database**

1. Create MySQL database:
```sql
CREATE DATABASE buysphere;
```

2. Import schema:
```bash
mysql -u root -p buysphere < database/schema.sql
```

3. Import sample products:
```bash
mysql -u root -p buysphere < database/seed.sql
```

### **3. Setup Backend**

```bash
cd backend
npm install
```

Create `.env` file (copy from `.env.example`):
```env
PORT=5000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=buysphere

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173
```

Start backend server:
```bash
npm run dev
```

Backend runs on: **http://localhost:5000**

### **4. Setup Frontend**

```bash
cd frontend
npm install
```

Start frontend dev server:
```bash
npm run dev
```

Frontend runs on: **http://localhost:5173**

---

## 🔌 API Documentation

### **Base URL**
```
http://localhost:5000/api
```

### **Authentication Endpoints**

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### **Product Endpoints**

#### Get All Products
```http
GET /api/products?page=1&limit=12&category=Electronics&search=phone
```

#### Get Product by ID
```http
GET /api/products/:id
```

#### Get Categories
```http
GET /api/products/categories
```

### **Cart Endpoints** _(Protected - Requires Auth Token)_

#### Get User's Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

#### Add to Cart
```http
POST /api/cart
Authorization: Bearer <token>
Content-Type: application/json

{
  "product_id": 1,
  "quantity": 2
}
```

#### Update Cart Item
```http
PUT /api/cart/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "quantity": 3
}
```

#### Remove from Cart
```http
DELETE /api/cart/:id
Authorization: Bearer <token>
```

### **Order Endpoints** _(Protected)_

#### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
```

#### Get Order History
```http
GET /api/orders
Authorization: Bearer <token>
```

#### Get Order Details
```http
GET /api/orders/:id
Authorization: Bearer <token>
```

---

## 🎨 Branding

### **Colors**
- **Primary Blue:** `#2563EB`
- **Primary Blue Dark:** `#1D4ED8`
- **Accent Orange:** `#F97316`
- **Accent Orange Dark:** `#EA580C`

### **Typography**
- Font Family: System fonts (SF Pro, Segoe UI, Roboto)
- Headings: 600 weight
- Body: 400 weight

### **Logo Files**
- `logo.svg` - Main logo with text
- `logo-horizontal.svg` - Horizontal variant
- `logo-dark.svg` - Dark mode compatible
- `favicon.svg` - Browser favicon

---

## 🔒 Security Features

- ✅ Password hashing with bcrypt (10 rounds)
- ✅ JWT token-based authentication
- ✅ Protected API routes with middleware
- ✅ SQL injection prevention (parameterized queries)
- ✅ CORS configuration
- ✅ Environment variable protection
- ✅ Input validation on frontend and backend

---

## 📱 Responsive Design

BuySphere is fully responsive across all devices:

- **Desktop:** Full-featured layout (1200px+)
- **Tablet:** Optimized grid layout (768px - 1199px)
- **Mobile:** Mobile-first design (< 768px)

---

## 🛠 Development Scripts

### Backend
```bash
npm start       # Production mode
npm run dev     # Development with nodemon
```

### Frontend
```bash
npm run dev     # Development server
npm run build   # Production build
npm run preview # Preview production build
```

---

## 🌟 Key Implementation Details

### **State-Persistent Cart Flow**

1. User logs in → JWT token stored in localStorage
2. React fetches cart from backend API
3. User adds/removes items → API updates MySQL
4. On page refresh → Cart fetched from database
5. After logout → Cart remains in database
6. User logs back in → Cart restored automatically

### **Context API Structure**

- **AuthContext:** Manages user authentication state
- **CartContext:** Manages cart state and operations

### **API Interceptors**

- Request: Automatically adds JWT token to headers
- Response: Handles 401 errors and redirects to login

---

## 🚧 Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Product image upload
- [ ] Advanced search with filters
- [ ] Order tracking with status updates
- [ ] Social authentication (Google, Facebook)

---

## 📄 License

This project is created for educational and portfolio purposes.

---

## 👨‍💻 Author

**BuySphere Team**  
_Building the future of e-commerce, one cart at a time._

---

## 🙏 Acknowledgments

- Unsplash for product images
- Modern design inspiration from top e-commerce platforms
- Clean architecture principles

---

<div align="center">
  <h3>🛍 BuySphere</h3>
  <p><em>"Never Lose What You Love."</em></p>
  <p>© 2026 BuySphere. All rights reserved.</p>
</div>

# 🛒 ShopNow — Full Stack E-Commerce Application

A complete, production-ready e-commerce web application built with **React**, **Node.js**, **Express**, and **MongoDB**.

---

## 📁 Project Structure

```
ecommerce/
├── backend/                  # Node.js + Express API
│   ├── config/
│   │   ├── db.js             # MongoDB connection
│   │   └── seed.js           # Database seeder
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── userController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   └── auth.js           # JWT auth middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── orders.js
│   │   ├── users.js
│   │   ├── cart.js
│   │   └── dashboard.js
│   ├── .env                  # Environment variables
│   ├── package.json
│   └── server.js             # Entry point
│
├── frontend/                 # React Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   └── ProductCard.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── ProductsPage.js
│   │   │   ├── ProductDetailPage.js
│   │   │   ├── CartPage.js
│   │   │   ├── CheckoutPage.js
│   │   │   ├── OrdersPage.js
│   │   │   ├── OrderDetailPage.js
│   │   │   ├── ProfilePage.js
│   │   │   └── admin/
│   │   │       ├── AdminLayout.js
│   │   │       ├── AdminDashboard.js
│   │   │       ├── AdminProducts.js
│   │   │       ├── AdminOrders.js
│   │   │       └── AdminUsers.js
│   │   ├── utils/
│   │   │   └── api.js        # Axios instance
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── package.json              # Root scripts
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have these installed:

| Tool | Version | Download |
|------|---------|----------|
| Node.js | v18+ | https://nodejs.org |
| MongoDB | v6+ | https://www.mongodb.com/try/download/community |
| npm | v9+ | Comes with Node.js |

---

## 🚀 Setup & Installation

### Step 1 — Clone / Open in VS Code

Open the `ecommerce` folder in VS Code:
```
File → Open Folder → select the "ecommerce" folder
```

### Step 2 — Install Backend Dependencies

Open a terminal in VS Code (`Ctrl + `` ` ``):

```bash
cd backend
npm install
```

### Step 3 — Install Frontend Dependencies

Open a **second terminal**:

```bash
cd frontend
npm install
```

### Step 4 — Configure Environment

The `.env` file in `backend/` is already configured for local development:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_in_production_2024
JWT_EXPIRE=30d
NODE_ENV=development
```

> ⚠️ Make sure MongoDB is **running** on your machine before the next step.
> Start MongoDB: `mongod` (or use MongoDB Compass)

### Step 5 — Seed the Database

In the `backend` terminal:

```bash
npm run seed
```

You should see:
```
✅ Database seeded successfully!
👤 Admin: admin@store.com / admin123
👤 User:  john@example.com / user123
```

### Step 6 — Start Both Servers

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# ✅ Server running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
# ✅ App running on http://localhost:3000
```

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@store.com | admin123 |
| **User** | john@example.com | user123 |

---

## 🌐 Application URLs

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| Products | http://localhost:3000/products |
| Login | http://localhost:3000/login |
| Register | http://localhost:3000/register |
| Cart | http://localhost:3000/cart |
| My Orders | http://localhost:3000/orders |
| Profile | http://localhost:3000/profile |
| **Admin Panel** | http://localhost:3000/admin |
| Admin Products | http://localhost:3000/admin/products |
| Admin Orders | http://localhost:3000/admin/orders |
| Admin Users | http://localhost:3000/admin/users |

---

## 📡 Backend API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Private |
| PUT | /api/auth/profile | Private |
| PUT | /api/auth/password | Private |

### Products
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/products | Public |
| GET | /api/products/:id | Public |
| GET | /api/products/categories | Public |
| POST | /api/products | Admin |
| PUT | /api/products/:id | Admin |
| DELETE | /api/products/:id | Admin |
| POST | /api/products/:id/reviews | Private |

### Orders
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/orders | Private |
| GET | /api/orders/my | Private |
| GET | /api/orders/:id | Private |
| PUT | /api/orders/:id/cancel | Private |
| GET | /api/orders/admin/all | Admin |
| PUT | /api/orders/:id/status | Admin |

### Users (Admin)
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/users | Admin |
| GET | /api/users/:id | Admin |
| PUT | /api/users/:id | Admin |
| DELETE | /api/users/:id | Admin |

### Dashboard
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/dashboard/stats | Admin |

---

## ✨ Features

### Storefront
- 🏠 Beautiful homepage with hero, categories, featured products
- 🔍 Product search and filter (category, price range, sort)
- 🛍️ Product detail with image gallery, reviews, ratings
- 🛒 Shopping cart with quantity management
- 💳 Checkout with address form and payment method selection
- 📦 Order tracking with visual timeline

### User Account
- 🔐 JWT-based authentication (register / login / logout)
- 👤 Profile management (name, phone, address)
- 🔒 Password change
- 📋 Order history with status badges

### Admin Panel
- 📊 Dashboard with revenue charts, order stats, low stock alerts
- 📦 Full product CRUD (create, edit, delete, toggle featured)
- 📋 Order management with status updates and notes
- 👥 User management with role assignment

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Recharts |
| Styling | Custom CSS Variables (dark theme) |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| HTTP Client | Axios |
| Dev Tools | Nodemon, Concurrently |

---

## 🔧 VS Code Tips

Install these extensions for best experience:
- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter**
- **MongoDB for VS Code**
- **Thunder Client** (for API testing)

---

## 📝 Notes

- Cart data is stored in `localStorage` (persists across sessions)
- Images use Unsplash URLs (internet required to display)
- Payment simulation only — no real payment gateway
- Change `JWT_SECRET` in `.env` before deploying to production

---

*Built with ❤️ — React + Node.js + MongoDB*

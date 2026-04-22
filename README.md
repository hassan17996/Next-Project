# SHNGILILA — Next.js + MongoDB Shop

A full-stack Next.js 14 application with MongoDB + Mongoose, featuring ISR, SSR, full CRUD, and a Buy Product feature.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up `.env.local`
Edit `.env.local` and add your MongoDB connection string:
```env
MONGO_URI=mongodb://127.0.0.1:27017/nexshop
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 3. Start the dev server
```bash
npm run dev
```

### 4. Seed the database (first time only)
Send a POST request to seed dummy data:
```
POST http://localhost:3000/api/seed
```

---

## 📁 Project Structure

```
src/
├── lib/
│   └── mongodb.js          # Mongoose connection (singleton)
├── models/
│   ├── user.js             # User schema
│   └── product.js          # Product schema
├── data/
│   ├── users.js            # Dummy seed users
│   └── products.js         # Dummy seed products
├── services/
│   ├── productService.js   # Product API helpers
│   └── userService.js      # User API helpers
├── components/
│   ├── Navbar.js
│   ├── ProductCard.js
│   └── ProductForm.js
└── pages/
    ├── index.js
    ├── news/index.js        # SSR + random toast
    ├── products/
    │   ├── index.js         # ISR list
    │   ├── form.js          # Create/Edit
    │   └── [id]/index.js   # ISR detail + Buy
    ├── users/
    │   ├── index.js         # ISR list + inline CRUD
    │   └── [id].js         # ISR detail + Buy Product
    └── api/
        ├── seed.js
        ├── news.js
        ├── products/
        │   ├── index.js    # GET all / POST
        │   └── [id].js     # GET / PUT / DELETE
        └── users/
            ├── index.js    # GET all / POST
            ├── [id].js     # GET / PUT / DELETE
            └── buy.js      # POST buy product
```

---

## 🔌 API Reference

### Products
| Method | Endpoint            | Action          |
|--------|---------------------|-----------------|
| GET    | /api/products       | Get all         |
| POST   | /api/products       | Create          |
| GET    | /api/products/:id   | Get by ID       |
| PUT    | /api/products/:id   | Update          |
| DELETE | /api/products/:id   | Delete          |

### Users
| Method | Endpoint         | Action          |
|--------|------------------|-----------------|
| GET    | /api/users       | Get all         |
| POST   | /api/users       | Create          |
| GET    | /api/users/:id   | Get by ID       |
| PUT    | /api/users/:id   | Update          |
| DELETE | /api/users/:id   | Delete          |
| POST   | /api/users/buy   | Buy a product   |

Buy body: `{ "userId": "...", "productId": "..." }`

---

## ⚡ Rendering Strategies

| Page             | Strategy | Revalidate |
|------------------|----------|------------|
| /products        | ISR      | 30s        |
| /products/[id]   | ISR      | 30s        |
| /users           | ISR      | 30s        |
| /users/[id]      | ISR      | 30s        |
| /news            | SSR      | per-request|

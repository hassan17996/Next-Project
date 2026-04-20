# NexShop — Next.js Product Store

A full-featured product management app built with **Next.js (Pages Router)**, **Bootstrap 5**, and **JSON Server**.

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run both Next.js and JSON Server together

```bash
npm run dev
```

This starts:
- **Next.js** at `http://localhost:3000`
- **JSON Server** (fake REST API) at `http://localhost:3001`

> Or run them separately:
> ```bash
> # Terminal 1
> npx next dev
>
> # Terminal 2
> npm run api
> ```

---

## 📁 Project Structure

```
src/
├── pages/
│   ├── index.js              # Home page
│   ├── _app.js               # Global layout (Navbar + Footer)
│   ├── 404.js                # Custom 404 (no Navbar/Footer)
│   ├── products/
│   │   ├── index.js          # Products listing with slider
│   │   ├── [id]/index.js     # Product detail page
│   │   └── form/index.js     # Add / Edit product form
│   └── contactus/
│       └── index.js          # Contact Us page
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProductCard.js
│   └── ProductForm.js
├── services/
│   └── productService.js     # All API calls (GET, POST, PUT, DELETE)
└── styles/
    └── globals.css
```

## 🗂️ API Endpoints (JSON Server)

| Method | Endpoint             | Description        |
|--------|----------------------|--------------------|
| GET    | /products            | Get all products   |
| GET    | /products/:id        | Get product by ID  |
| POST   | /products            | Create product     |
| PUT    | /products/:id        | Update product     |
| DELETE | /products/:id        | Delete product     |

## 🛠️ Tech Stack

- **Next.js 14** — Pages Router, file-based routing
- **Bootstrap 5** + **Bootstrap Icons**
- **react-slick** — Product carousel slider
- **JSON Server** — Fake REST API backed by `db.json`
- **JavaScript** (no TypeScript)

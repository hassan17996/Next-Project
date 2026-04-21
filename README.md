# NexShop — Day 2

Extends Day 1 with ISR, SSR, Buy Product, and Total Price features.

## Setup & Run

```bash
npm install
npm run dev
```

Runs:
- **JSON Server** on `http://localhost:3001` (mock backend)
- **Next.js** on `http://localhost:3000`

## New Features vs Day 1

### 1. ISR — Incremental Static Regeneration

| Page | Method | Revalidate |
|------|--------|------------|
| `/products` | `getStaticProps` | 30 seconds |
| `/products/[id]` | `getStaticPaths` + `getStaticProps` | 60 seconds |

Pages are pre-rendered at build time and automatically regenerated in the background without a full rebuild.

### 2. Buy Product Button

- Available on both the product card (list page) and the product detail page
- Clicking **Buy Now** reduces the stock count by 1
- On the detail page, stock is PATCHed to JSON Server immediately
- Out-of-stock products disable the button automatically

### 3. Total Price Calculation

- Tracked on the `/products` page in React state
- A summary bar appears when any item is purchased, showing:
  - Number of items bought
  - Total price of all purchases
  - Clear Cart button to reset

### 4. SSR News Page — `/news`

- Uses `getServerSideProps` — data is fetched fresh on **every** request
- Displays simulated news articles
- A **random toast notification** appears on each page load (e.g. "Breaking News: Product updated successfully!")
- Toast auto-dismisses after 5 seconds

## Project Structure

```
pages/
  index.js              # Home page
  products/
    index.js            # Products list (ISR - revalidate: 30s)
    [id].js             # Product detail (ISR - revalidate: 60s)
    form.js             # Add / Edit form
  news/
    index.js            # News page (SSR - getServerSideProps)
  contactus.js
  404.js
components/
  Navbar.js             # Includes News link
  Footer.js
  ProductCard.js        # Buy Now button + stock badge
  ProductForm.js        # Create/Edit with stock field
  Toast.js              # Random SSR toast notification
services/
  productService.js     # CRUD via JSON Server
styles/
  globals.css
db.json                 # JSON Server mock database
```

## API Endpoints (JSON Server)

| Method | Endpoint        | Action            |
|--------|-----------------|-------------------|
| GET    | /products       | Get all products  |
| GET    | /products/:id   | Get product by ID |
| POST   | /products       | Create product    |
| PUT    | /products/:id   | Full update       |
| PATCH  | /products/:id   | Partial update (stock) |
| DELETE | /products/:id   | Delete product    |

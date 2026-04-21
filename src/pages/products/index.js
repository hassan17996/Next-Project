import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

export async function getStaticProps() {
  try {
    const res = await fetch('https://dummyjson.com/products?limit=0');
    const json = await res.json();
    return {
      props: { initialProducts: json.products },
      revalidate: 30,
    };
  } catch {
    return {
      props: { initialProducts: [] },
      revalidate: 30,
    };
  }
}

export default function ProductsPage({ initialProducts }) {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [purchased, setPurchased] = useState({});

  const handleDelete = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const handleBuy = (product) => {
    if (product.stock <= 0) return;
    setPurchased(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    setProducts(prev =>
      prev.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p)
    );
  };

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  const totalPrice = products.reduce((sum, p) => sum + (purchased[p.id] || 0) * p.price, 0);
  const totalItems = Object.values(purchased).reduce((a, b) => a + b, 0);

  return (
    <>
      <Head><title>Products — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container">

          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <p className="text-primary fw-semibold text-uppercase small mb-1">Catalog · ISR</p>
              <h2 className="fw-bold text-light mb-1">All Products</h2>
              <p className="text-secondary mb-0">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
            <div className="d-flex gap-2 align-items-center flex-wrap">
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <i className="bi bi-search" />
                </span>
                <input
                  type="text" value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>
              <Link href="/products/form" className="btn btn-primary fw-semibold text-nowrap">
                <i className="bi bi-plus-lg me-1" />Add Product
              </Link>
            </div>
          </div>

          {totalItems > 0 && (
            <div className="alert d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4"
              style={{ background: 'rgba(108,99,255,0.15)', border: '1px solid #6c63ff', borderRadius: 12 }}>
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-cart-check-fill text-primary fs-5" />
                <span className="text-light fw-semibold">
                  {totalItems} item{totalItems !== 1 ? 's' : ''} purchased
                </span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <span className="text-secondary small">Total Price:</span>
                <span className="fs-5 fw-bold text-primary">${totalPrice.toFixed(2)}</span>
                <button className="btn btn-sm btn-outline-secondary" onClick={() => setPurchased({})}>
                  Clear Cart
                </button>
              </div>
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="row g-4">
              {filtered.map(product => (
                <div key={product.id} className="col-sm-6 col-lg-4">
                  <ProductCard
                    product={product}
                    onDelete={handleDelete}
                    onBuy={handleBuy}
                    purchasedQty={purchased[product.id] || 0}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{ width: 80, height: 80 }}>
                <i className="bi bi-box-seam text-primary fs-2" />
              </div>
              <h5 className="fw-bold text-light">No products found</h5>
              <p className="text-secondary">{search ? 'Try a different search term.' : 'Start by adding your first product.'}</p>
              {!search && (
                <Link href="/products/form" className="btn btn-primary fw-semibold">
                  <i className="bi bi-plus-lg me-2" />Add First Product
                </Link>
              )}
            </div>
          )}

          <div className="text-center mt-5">
            <span className="badge bg-secondary text-light small">
              <i className="bi bi-arrow-clockwise me-1" />
              ISR enabled — page revalidates every 30 seconds
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

// ISR — revalidate every 30 seconds
export async function getStaticProps() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/products`);
    const json = await res.json();
    return {
      props: { initialProducts: json.data || [] },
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

  const handleDelete = (id) => setProducts((prev) => prev.filter((p) => p._id !== id));

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Head><title>Products — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5">
            <div>
              <p className="text-primary fw-semibold text-uppercase small mb-1">Catalog · ISR</p>
              <h2 className="fw-bold text-light mb-1">All Products</h2>
              <p className="text-secondary mb-0">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <i className="bi bi-search" />
                </span>
                <input
                  type="text" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products…"
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>
              <Link href="/products/form" className="btn btn-primary fw-semibold text-nowrap">
                <i className="bi bi-plus-lg me-1" />Add Product
              </Link>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="row g-4">
              {filtered.map((product) => (
                <div key={product._id} className="col-sm-6 col-lg-4">
                  <ProductCard product={product} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: 80, height: 80 }}>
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
        </div>
      </div>
    </>
  );
}

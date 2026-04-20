import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getAllProducts } from '@/services/productService';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [search, setSearch]     = useState('');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAllProducts();
      setProducts(data);
    } catch {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Head><title>Products — NexShop</title></Head>

      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5">
            <div>
              <p className="text-primary fw-semibold text-uppercase small mb-1 letter-spacing-wide">Catalog</p>
              <h2 className="fw-bold text-light mb-1">All Products</h2>
              <p className="text-secondary mb-0">
                {loading ? 'Loading…' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`}
              </p>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <i className="bi bi-search" />
                </span>
                <input
                  type="text" value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search products…"
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>
              <Link href="/products/form" className="btn btn-primary fw-semibold text-nowrap">
                <i className="bi bi-plus-lg me-1" />Add Product
              </Link>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-danger d-flex align-items-start gap-3">
              <i className="bi bi-exclamation-triangle-fill mt-1" />
              <div>
                <strong>Connection Error</strong>
                <p className="mb-0 mt-1 small">{error}</p>
                <button onClick={fetchProducts} className="btn btn-danger btn-sm mt-2">
                  Try Again
                </button>
              </div>
            </div>
          )}

          {/* Skeleton */}
          {loading && (
            <div className="row g-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="col-sm-6 col-lg-4">
                  <div className="card bg-dark border-secondary overflow-hidden">
                    <div className="skeleton bg-secondary" style={{ height: 200 }} />
                    <div className="card-body">
                      <div className="skeleton bg-secondary rounded mb-2" style={{ height: 16 }} />
                      <div className="skeleton bg-secondary rounded" style={{ height: 12, width: '70%' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Product grid */}
          {!loading && !error && filtered.length > 0 && (
            <div className="row g-4">
              {filtered.map(product => (
                <div key={product.id} className="col-sm-6 col-lg-4">
                  <ProductCard product={product} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filtered.length === 0 && (
            <div className="text-center py-5">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
                style={{ width: 80, height: 80 }}>
                <i className="bi bi-box-seam text-primary fs-2" />
              </div>
              <h5 className="fw-bold text-light">No products found</h5>
              <p className="text-secondary">
                {search ? 'Try a different search term.' : 'Start by adding your first product.'}
              </p>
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

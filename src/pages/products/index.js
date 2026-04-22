import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';
import ProductCard from '@/components/ProductCard';

const GUEST_LIMIT = 3;

export async function getStaticProps() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/products`);
    const json = await res.json();
    return { props: { initialProducts: json.data || [] }, revalidate: 30 };
  } catch {
    return { props: { initialProducts: [] }, revalidate: 30 };
  }
}

export default function ProductsPage({ initialProducts }) {
  const { data: session, status } = useSession();
  const isLoggedIn = !!session;
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');

  const handleDelete = (id) => setProducts((prev) => prev.filter((p) => p._id !== id));

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  // Guests see only first 3 products
  const visible = isLoggedIn ? filtered : filtered.slice(0, GUEST_LIMIT);
  const hiddenCount = isLoggedIn ? 0 : Math.max(0, filtered.length - GUEST_LIMIT);

  return (
    <>
      <Head><title>Products — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5">
            <div>
              <p className="text-primary fw-semibold text-uppercase small mb-1">Catalog · ISR</p>
              <h2 className="fw-bold text-light mb-1">All Products</h2>
              <p className="text-secondary mb-0">
                {isLoggedIn
                  ? `${filtered.length} product${filtered.length !== 1 ? 's' : ''} found`
                  : `Showing ${visible.length} of ${filtered.length} products — sign in to see all`}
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
              {isLoggedIn && (
                <Link href="/products/form" className="btn btn-primary fw-semibold text-nowrap">
                  <i className="bi bi-plus-lg me-1" />Add Product
                </Link>
              )}
            </div>
          </div>

          {/* Guest info banner */}
          {!isLoggedIn && status !== 'loading' && (
            <div className="alert border border-primary bg-primary bg-opacity-10 d-flex align-items-center gap-3 mb-4 p-3 rounded-3">
              <i className="bi bi-lock-fill text-primary fs-4 flex-shrink-0" />
              <div className="flex-grow-1">
                <div className="fw-semibold text-light">You are browsing as a guest</div>
                <div className="text-secondary small">Sign in to unlock all {filtered.length} products, See More, Edit, Delete, and real-time notifications.</div>
              </div>
              <button onClick={() => signIn()} className="btn btn-primary btn-sm fw-semibold text-nowrap">
                <i className="bi bi-person-circle me-1" />Sign In
              </button>
            </div>
          )}

          {/* Product grid */}
          {visible.length > 0 ? (
            <>
              <div className="row g-4">
                {visible.map((product) => (
                  <div key={product._id} className="col-sm-6 col-lg-4">
                    <ProductCard product={product} onDelete={handleDelete} />
                  </div>
                ))}
              </div>

              {/* Locked products blur section */}
              {hiddenCount > 0 && (
                <div className="position-relative mt-4" style={{ overflow: 'hidden' }}>
                  {/* Blurred preview rows */}
                  <div style={{ filter: 'blur(6px)', pointerEvents: 'none', opacity: 0.45 }}>
                    <div className="row g-4">
                      {filtered.slice(GUEST_LIMIT, GUEST_LIMIT + 3).map((product) => (
                        <div key={product._id} className="col-sm-6 col-lg-4">
                          <div className="card h-100 bg-dark border-secondary text-light overflow-hidden">
                            <div style={{ paddingTop: '62%', background: '#1a1a2e' }} />
                            <div className="card-body p-3">
                              <div className="bg-secondary rounded mb-2" style={{ height: 12, width: '60%' }} />
                              <div className="bg-secondary rounded" style={{ height: 10, width: '40%' }} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Overlay CTA */}
                  <div
                    className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ background: 'linear-gradient(to bottom, transparent 0%, rgba(13,13,13,0.97) 60%)' }}
                  >
                    <div className="text-center px-4 py-4">
                      <div
                        className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 mb-3"
                        style={{ width: 64, height: 64 }}
                      >
                        <i className="bi bi-lock-fill text-primary fs-3" />
                      </div>
                      <h5 className="fw-bold text-light mb-2">
                        {hiddenCount} more product{hiddenCount !== 1 ? 's' : ''} hidden
                      </h5>
                      <p className="text-secondary small mb-3">
                        Sign in with GitHub or Google to unlock the full catalog.
                      </p>
                      <button
                        onClick={() => signIn()}
                        className="btn btn-primary fw-bold px-4"
                      >
                        <i className="bi bi-unlock me-2" />Unlock All Products
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-5">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: 80, height: 80 }}>
                <i className="bi bi-box-seam text-primary fs-2" />
              </div>
              <h5 className="fw-bold text-light">No products found</h5>
              <p className="text-secondary">{search ? 'Try a different search term.' : 'Start by adding your first product.'}</p>
              {!search && isLoggedIn && (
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

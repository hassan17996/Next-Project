import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { AuthGuard } from '@/lib/auth';

export async function getStaticPaths() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/users`);
    const json = await res.json();
    const paths = (json.data || []).map((u) => ({ params: { id: u._id.toString() } }));
    return { paths, fallback: 'blocking' };
  } catch {
    return { paths: [], fallback: 'blocking' };
  }
}

export async function getStaticProps({ params }) {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const [userRes, productsRes] = await Promise.all([
      fetch(`${BASE_URL}/api/users/${params.id}`),
      fetch(`${BASE_URL}/api/products`),
    ]);
    if (!userRes.ok) return { notFound: true };
    const userJson = await userRes.json();
    const productsJson = await productsRes.json();
    return {
      props: { initialUser: userJson.data, products: productsJson.data || [] },
      revalidate: 30,
    };
  } catch {
    return { notFound: true };
  }
}

function UserDetailContent({ initialUser, products }) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser);
  const [buyingId, setBuyingId] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const handleBuy = async (product) => {
    if (product.stock < 1) return;
    setBuyingId(product._id);
    try {
      const res = await fetch('/api/users/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user._id, productId: product._id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.message);
      setUser((prev) => ({ ...prev, purchasedProducts: json.data.purchasedProducts }));
      showToast(`✅ Bought "${product.title}" for $${product.price.toFixed(2)}!`);
    } catch (err) {
      showToast(`❌ ${err.message}`);
    } finally {
      setBuyingId(null);
    }
  };

  const totalSpent = (user.purchasedProducts || []).reduce((sum, p) => sum + p.price, 0);

  if (router.isFallback) {
    return (
      <div className="d-flex align-items-center justify-content-center py-5 bg-dark text-secondary" style={{ minHeight: '60vh' }}>
        <div className="spinner-border spinner-border-sm text-primary me-2" />Loading…
      </div>
    );
  }

  return (
    <>
      <Head><title>{user.name} — SHNGILILA</title></Head>

      {/* Toast notification */}
      {toast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1100 }}>
          <div className="toast show align-items-center text-bg-primary border-0">
            <div className="d-flex">
              <div className="toast-body fw-semibold">{toast}</div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setToast('')} />
            </div>
          </div>
        </div>
      )}

      <div className="py-5 bg-dark text-light">
        <div className="container">
          <nav className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link href="/users" className="text-secondary text-decoration-none">Users</Link></li>
              <li className="breadcrumb-item active text-light">{user.name}</li>
            </ol>
          </nav>

          <div className="row g-5">
            {/* User Profile Card */}
            <div className="col-lg-4">
              <div className="card bg-dark border-secondary text-center p-4">
                <img
                  src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                  alt={user.name}
                  className="rounded-circle mx-auto mb-3 border border-primary"
                  width={100} height={100}
                  style={{ objectFit: 'cover', background: '#111' }}
                />
                <h4 className="fw-bold text-light mb-1">{user.name}</h4>
                <p className="text-secondary mb-2">{user.email}</p>
                <span className={`badge ${user.role === 'admin' ? 'bg-primary' : 'bg-secondary'} mb-3`}>
                  {user.role}
                </span>
                <hr className="border-secondary" />
                <div className="row text-center g-3">
                  <div className="col-6">
                    <div className="fs-4 fw-bold text-primary">{(user.purchasedProducts || []).length}</div>
                    <div className="text-secondary small">Purchases</div>
                  </div>
                  <div className="col-6">
                    <div className="fs-4 fw-bold text-success">${totalSpent.toFixed(2)}</div>
                    <div className="text-secondary small">Total Spent</div>
                  </div>
                </div>
              </div>

              {/* Purchase History */}
              {(user.purchasedProducts || []).length > 0 && (
                <div className="card bg-dark border-secondary mt-4 p-3">
                  <h6 className="fw-bold text-light mb-3">
                    <i className="bi bi-bag-check me-2 text-primary" />Purchase History
                  </h6>
                  {user.purchasedProducts.map((p, i) => (
                    <div key={i} className="d-flex align-items-center gap-3 mb-3">
                      <img
                        src={p.thumbnail || 'https://placehold.co/48x48?text=P'}
                        alt={p.title} width={48} height={48}
                        className="rounded border border-secondary"
                        style={{ objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1 overflow-hidden">
                        <div className="text-light small fw-semibold text-truncate">{p.title}</div>
                        <div className="text-secondary small">${p.price.toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                  <hr className="border-secondary" />
                  <div className="d-flex justify-content-between fw-bold">
                    <span className="text-secondary">Total</span>
                    <span className="text-success">${totalSpent.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Products Shop */}
            <div className="col-lg-8">
              <h5 className="fw-bold text-light mb-4">
                <i className="bi bi-shop me-2 text-primary" />Buy Products
              </h5>
              <div className="row g-3">
                {products.map((product) => (
                  <div key={product._id} className="col-sm-6">
                    <div className="card bg-dark border-secondary text-light h-100 overflow-hidden product-card">
                      <div style={{ height: 130, overflow: 'hidden' }}>
                        <img
                          src={product.thumbnail || 'https://placehold.co/400x200'}
                          alt={product.title} className="w-100 h-100 card-img-zoom"
                          style={{ objectFit: 'cover' }}
                          onError={(e) => { e.target.src = 'https://placehold.co/400x200?text=No+Image'; }}
                        />
                      </div>
                      <div className="card-body p-3">
                        <span className="badge bg-primary bg-opacity-25 text-primary small mb-1">{product.category}</span>
                        <h6 className="fw-bold text-light mb-1">{product.title}</h6>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="text-primary fw-bold">${product.price.toFixed(2)}</span>
                          <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'} bg-opacity-25 text-${product.stock > 0 ? 'success' : 'danger'}`}>
                            {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                          </span>
                        </div>
                        <button
                          onClick={() => handleBuy(product)}
                          disabled={buyingId === product._id || product.stock < 1}
                          className="btn btn-primary btn-sm w-100 fw-semibold"
                        >
                          {buyingId === product._id
                            ? <><span className="spinner-border spinner-border-sm me-1" />Buying…</>
                            : <><i className="bi bi-cart-plus me-1" />Buy</>}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function UserDetailPage({ initialUser, products }) {
  return (
    <AuthGuard>
      <UserDetailContent initialUser={initialUser} products={products} />
    </AuthGuard>
  );
}

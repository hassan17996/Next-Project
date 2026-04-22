import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { deleteProduct } from '@/services/productService';

export async function getStaticPaths() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/products`);
    const json = await res.json();
    const paths = (json.data || []).map((p) => ({ params: { id: p._id.toString() } }));
    return { paths, fallback: 'blocking' };
  } catch {
    return { paths: [], fallback: 'blocking' };
  }
}

export async function getStaticProps({ params }) {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/products/${params.id}`);
    if (!res.ok) return { notFound: true };
    const json = await res.json();
    return { props: { product: json.data }, revalidate: 30 };
  } catch {
    return { notFound: true };
  }
}

export default function ProductDetailPage({ product }) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const isLoggedIn = !!session;
  const [buyMsg, setBuyMsg] = useState('');
  const [buying, setBuying] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product._id);
      router.push('/products');
    } catch {
      alert('Failed to delete product.');
    }
  };

  const handleBuy = async () => {
    setBuying(true);
    await new Promise((r) => setTimeout(r, 600));
    setBuyMsg(`"${product.title}" added to your purchases!`);
    setBuying(false);
  };

  if (router.isFallback || status === 'loading') {
    return (
      <div
        className="d-flex align-items-center justify-content-center bg-dark text-secondary"
        style={{ minHeight: '60vh' }}
      >
        <div className="spinner-border spinner-border-sm text-primary me-2" />
        Loading…
      </div>
    );
  }

  /* ── Guest gate — show a teaser instead of the full detail ── */
  if (!isLoggedIn) {
    return (
      <>
        <Head><title>{product.title} — SHNGILILA</title></Head>
        <div className="py-5 bg-dark text-light">
          <div className="container">
            <nav className="mb-4">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link href="/" className="text-secondary text-decoration-none">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link href="/products" className="text-secondary text-decoration-none">Products</Link>
                </li>
                <li className="breadcrumb-item active text-light">{product.title}</li>
              </ol>
            </nav>

            <div className="row g-5 align-items-center">
              {/* Blurred image */}
              <div className="col-md-5">
                <div className="position-relative rounded-3 overflow-hidden border border-secondary">
                  <img
                    src={product.thumbnail || 'https://placehold.co/600x400'}
                    alt={product.title}
                    className="w-100"
                    style={{ maxHeight: 380, objectFit: 'cover', filter: 'blur(8px)', transform: 'scale(1.05)' }}
                  />
                  <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <i className="bi bi-lock-fill text-white" style={{ fontSize: 48 }} />
                  </div>
                </div>
              </div>

              {/* Sign-in CTA */}
              <div className="col-md-7">
                <span className="badge bg-primary bg-opacity-25 text-primary mb-2">{product.category}</span>
                <h2 className="fw-bold text-light mb-2">{product.title}</h2>
                <p className="text-secondary mb-4">
                  Sign in to see the full product description, price, stock info, and to purchase this item.
                </p>
                <div className="d-flex flex-column gap-3 p-4 rounded-3 border border-primary bg-primary bg-opacity-10"
                  style={{ maxWidth: 360 }}>
                  <div className="fw-semibold text-light">
                    <i className="bi bi-lock-fill text-primary me-2" />Members-only content
                  </div>
                  {['Full product details & price', 'Stock availability', 'Buy Now button', 'Edit & Delete access'].map((f) => (
                    <div key={f} className="d-flex align-items-center gap-2">
                      <i className="bi bi-check-circle-fill text-success small" />
                      <span className="text-secondary small">{f}</span>
                    </div>
                  ))}
                  <button
                    onClick={() => signIn()}
                    className="btn btn-primary fw-bold mt-1"
                  >
                    <i className="bi bi-unlock me-2" />Sign In to View
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ── Logged-in: full product detail ── */
  return (
    <>
      <Head><title>{product.title} — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container">
          <nav className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/" className="text-secondary text-decoration-none">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/products" className="text-secondary text-decoration-none">Products</Link>
              </li>
              <li className="breadcrumb-item active text-light">{product.title}</li>
            </ol>
          </nav>

          {buyMsg && (
            <div className="alert alert-success d-flex align-items-center gap-2 mb-4">
              <i className="bi bi-check-circle-fill" />{buyMsg}
            </div>
          )}

          <div className="row g-5">
            <div className="col-md-5">
              <img
                src={product.thumbnail || 'https://placehold.co/600x400?text=No+Image'}
                alt={product.title}
                className="w-100 rounded-3 border border-secondary"
                style={{ maxHeight: 380, objectFit: 'cover' }}
                onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
              />
            </div>

            <div className="col-md-7 d-flex flex-column gap-3">
              <div>
                <span className="badge bg-primary bg-opacity-25 text-primary mb-2">
                  {product.category}
                </span>
                <h2 className="fw-bold text-light mb-1">{product.title}</h2>
                <p className="text-secondary">{product.description}</p>
              </div>

              <div className="d-flex align-items-center gap-3">
                <span className="fs-3 fw-bold text-primary">${Number(product.price).toFixed(2)}</span>
                <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>

              <div className="d-flex gap-2 flex-wrap mt-2">
                <button
                  onClick={handleBuy}
                  disabled={buying || product.stock < 1}
                  className="btn btn-primary fw-bold px-4"
                >
                  {buying
                    ? <><span className="spinner-border spinner-border-sm me-2" />Buying…</>
                    : <><i className="bi bi-cart-plus me-2" />Buy Now</>}
                </button>
                <Link
                  href={`/products/form?id=${product._id}`}
                  className="btn btn-outline-warning fw-semibold"
                >
                  <i className="bi bi-pencil me-2" />Edit
                </Link>
                <button onClick={handleDelete} className="btn btn-outline-danger fw-semibold">
                  <i className="bi bi-trash3 me-2" />Delete
                </button>
                <Link href="/products" className="btn btn-outline-secondary fw-semibold">
                  <i className="bi bi-arrow-left me-2" />Back
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

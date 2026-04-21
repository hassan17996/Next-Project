import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

const BASE_URL = 'https://dummyjson.com';

export async function getStaticPaths() {
  try {
    const res = await fetch(`${BASE_URL}/products`);
    const products = await res.json();
    const paths = products.map(p => ({ params: { id: String(p.id) } }));
    return { paths, fallback: 'blocking' };
  } catch {
    return { paths: [], fallback: 'blocking' };
  }
}

export async function getStaticProps({ params }) {
  try {
    const res = await fetch(`${BASE_URL}/products/${params.id}`);
    if (!res.ok) return { notFound: true };
    const product = await res.json();
    return {
      props: { product },
      revalidate: 60,
    };
  } catch {
    return { notFound: true };
  }
}

export default function ProductDetailPage({ product }) {
  const router = useRouter();
  const [stock, setStock] = useState(product.stock);
  const [purchased, setPurchased] = useState(false);
  const [buying, setBuying] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleBuy = async () => {
    if (stock <= 0) return;
    setBuying(true);
    try {
      await fetch(`${BASE_URL}/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: stock - 1 }),
      });
      setStock(s => s - 1);
      setPurchased(true);
    } catch {
      alert('Purchase failed. Please try again.');
    } finally {
      setBuying(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    setDeleting(true);
    try {
      await fetch(`${BASE_URL}/products/${product.id}`, { method: 'DELETE' });
      router.push('/products');
    } catch {
      alert('Failed to delete product.');
      setDeleting(false);
    }
  };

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

          <div className="row g-5">
            <div className="col-md-5">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-100 rounded-3 border border-secondary"
                style={{ maxHeight: 380, objectFit: 'cover' }}
                onError={e => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
              />
            </div>

            <div className="col-md-7 d-flex flex-column gap-3">
              <div>
                <h2 className="fw-bold text-light mb-1">{product.title}</h2>
                <p className="text-secondary">{product.description}</p>
              </div>

              <div className="d-flex align-items-center gap-3 flex-wrap">
                <span className="fs-3 fw-bold text-primary">${Number(product.price).toFixed(2)}</span>
                <span className={`badge ${stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                  {stock > 0 ? `${stock} in stock` : 'Out of stock'}
                </span>
              </div>

              {purchased && (
                <div className="alert alert-success d-flex align-items-center gap-2 py-2">
                  <i className="bi bi-check-circle-fill" />
                  Purchase successful! Stock updated.
                </div>
              )}

              {/* Buy Product button */}
              <button
                onClick={handleBuy}
                disabled={stock <= 0 || buying}
                className="btn btn-success fw-bold w-100"
                style={{ fontSize: '1.05rem' }}
              >
                {buying ? (
                  <><span className="spinner-border spinner-border-sm me-2" />Processing…</>
                ) : stock <= 0 ? (
                  <><i className="bi bi-x-circle me-2" />Out of Stock</>
                ) : (
                  <><i className="bi bi-cart-plus me-2" />Buy Product — ${Number(product.price).toFixed(2)}</>
                )}
              </button>

              <div className="d-flex gap-3 flex-wrap">
                <Link
                  href={`/products/form?id=${product.id}`}
                  className="btn btn-outline-warning fw-semibold flex-fill"
                >
                  <i className="bi bi-pencil me-2" />Edit
                </Link>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="btn btn-outline-danger fw-semibold flex-fill"
                >
                  {deleting
                    ? <><span className="spinner-border spinner-border-sm me-2" />Deleting…</>
                    : <><i className="bi bi-trash3 me-2" />Delete</>}
                </button>
                <Link href="/products" className="btn btn-outline-secondary fw-semibold flex-fill">
                  <i className="bi bi-arrow-left me-2" />Back
                </Link>
              </div>

              <div className="mt-2">
                <span className="badge bg-secondary text-light small">
                  <i className="bi bi-arrow-clockwise me-1" />
                  ISR — revalidates every 60 seconds
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

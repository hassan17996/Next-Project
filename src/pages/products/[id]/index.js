import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { deleteProduct } from '@/services/productService';

// ISR with dynamic paths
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
    return {
      props: { product: json.data },
      revalidate: 30,
    };
  } catch {
    return { notFound: true };
  }
}

export default function ProductDetailPage({ product }) {
  const router = useRouter();
  const [buying, setBuying] = useState(false);
  const [buyMsg, setBuyMsg] = useState('');

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product._id);
      router.push('/products');
    } catch {
      alert('Failed to delete product.');
    }
  };

  // Demo buy: needs a userId — here we just show a toast
  const handleBuy = async () => {
    setBuying(true);
    setBuyMsg('');
    try {
      await new Promise((r) => setTimeout(r, 600)); // simulate
      setBuyMsg(`"${product.title}" added to your purchases!`);
    } finally {
      setBuying(false);
    }
  };

  if (router.isFallback) {
    return (
      <div className="d-flex align-items-center justify-content-center py-5 text-secondary bg-dark" style={{ minHeight: '60vh' }}>
        <div className="spinner-border spinner-border-sm text-primary me-2" />
        Loading product…
      </div>
    );
  }

  return (
    <>
      <Head><title>{product.title} — SHNGILILA</title></Head>
      <div className="py-5 bg-dark text-light">
        <div className="container">
          <nav className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link href="/" className="text-secondary text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link href="/products" className="text-secondary text-decoration-none">Products</Link></li>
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
                <span className="badge bg-primary bg-opacity-25 text-primary mb-2">{product.category}</span>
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
                <Link href={`/products/form?id=${product._id}`} className="btn btn-outline-warning fw-semibold">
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

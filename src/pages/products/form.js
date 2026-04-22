import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import ProductForm from '@/components/ProductForm';
import { getProductById } from '@/services/productService';
import { AuthGuard } from '@/lib/auth';

function ProductFormContent() {
  const router = useRouter();
  const { id } = router.query;
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!router.isReady || !id) return;
    setLoading(true);
    getProductById(id)
      .then((data) => setInitial(data))
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [router.isReady, id]);

  const isEdit = router.isReady && !!id;

  return (
    <>
      <Head>
        <title>{isEdit ? 'Edit Product' : 'Add Product'} — SHNGILILA</title>
      </Head>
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
              <li className="breadcrumb-item active text-light">
                {isEdit ? 'Edit Product' : 'Add Product'}
              </li>
            </ol>
          </nav>

          {error && (
            <div className="alert alert-danger text-center mx-auto" style={{ maxWidth: 600 }}>
              <i className="bi bi-exclamation-triangle me-2" />{error}
              <div className="mt-2">
                <Link href="/products" className="btn btn-danger btn-sm">Back to Products</Link>
              </div>
            </div>
          )}

          {(!router.isReady || loading) ? (
            <div className="mx-auto" style={{ maxWidth: 600 }}>
              <div className="card bg-dark border-secondary p-5 text-center">
                <div className="d-flex align-items-center justify-content-center gap-3 text-secondary py-4">
                  <div className="spinner-border spinner-border-sm text-primary" />
                  <span>{loading ? 'Loading product data…' : 'Preparing form…'}</span>
                </div>
              </div>
            </div>
          ) : (
            !error && <ProductForm initial={isEdit ? initial : null} />
          )}
        </div>
      </div>
    </>
  );
}

export default function ProductFormPage() {
  return (
    <AuthGuard>
      <ProductFormContent />
    </AuthGuard>
  );
}

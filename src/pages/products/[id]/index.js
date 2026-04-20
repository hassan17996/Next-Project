import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { getProductById, deleteProduct } from '@/services/productService';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!router.isReady) return;
    if (!id) return;
    setLoading(true);
    getProductById(id)
      .then(setProduct)
      .catch(() => setError('Product not found.'))
      .finally(() => setLoading(false));
  }, [router.isReady, id]);

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product.id);
      router.push('/products');
    } catch {
      alert('Failed to delete product.');
    }
  };

  if (loading) return (
    <div className="py-5 bg-dark text-light">
      <div className="container" style={{ maxWidth: 860 }}>
        <div className="card bg-dark border-secondary p-4 d-flex flex-row gap-4 flex-wrap">
          <div className="skeleton bg-secondary rounded flex-shrink-0" style={{ width: 280, height: 280 }} />
          <div className="flex-grow-1">
            {[80, 50, 100, 60].map((w, i) => (
              <div key={i} className="skeleton bg-secondary rounded mb-3" style={{ height: 16, width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="py-5 bg-dark text-light text-center">
      <div className="container">
        <i className="bi bi-exclamation-triangle text-danger fs-1" />
        <h4 className="mt-3 text-light">{error}</h4>
        <Link href="/products" className="btn btn-primary mt-3">← Back to Products</Link>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <>
      <Head><title>{product.title} — NexShop</title></Head>

      <div className="py-5 bg-dark text-light">
        <div className="container" style={{ maxWidth: 940 }}>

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

          <div className="card bg-dark border-secondary overflow-hidden">
            <div className="row g-0">

              {/* Image */}
              <div className="col-md-5">
                <div className="img-cover-wrapper" style={{ paddingTop: '100%' }}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    onError={e => { e.target.src = 'https://placehold.co/600x600?text=No+Image'; }}
                  />
                </div>
              </div>

              <div className="col-md-7 d-flex flex-column p-4">
                <div className="flex-grow-1">

                  <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 mb-3 d-inline-block">
                    ID: #{product.id}
                  </span>

                  <h1 className="h3 fw-bold text-light mb-3">{product.title}</h1>

                  <div className="d-flex align-items-center gap-3 mb-4">
                    <span className="fs-2 fw-bold text-primary">${Number(product.price).toFixed(2)}</span>
                    <div className="d-flex align-items-center gap-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <i key={i}
                          className={`bi bi-star${i < Math.round(product.rating ?? 5) ? '-fill' : ''} text-warning`}
                        />
                      ))}
                      {product.rating && (
                        <span className="text-secondary small ms-1">({product.rating})</span>
                      )}
                    </div>
                  </div>

                  {(product.category || product.brand) && (
                    <div className="d-flex gap-2 flex-wrap mb-3">
                      {product.category && (
                        <span className="badge bg-secondary text-light rounded-pill px-3 py-2">
                          <i className="bi bi-tag me-1" />{product.category}
                        </span>
                      )}
                      {product.brand && (
                        <span className="badge bg-secondary text-light rounded-pill px-3 py-2">
                          <i className="bi bi-building me-1" />{product.brand}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="border-top border-secondary pt-3 mb-4">
                    <h6 className="fw-semibold text-secondary mb-2">About this product</h6>
                    <p className="text-secondary lh-lg mb-0">{product.description}</p>
                  </div>

                  {product.stock !== undefined && (
                    <div className="mb-3">
                      <span className={`badge rounded-pill px-3 py-2 ${product.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                        <i className={`bi bi-${product.stock > 0 ? 'check-circle' : 'x-circle'} me-1`} />
                        {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                      </span>
                    </div>
                  )}

                  <div className="d-flex gap-4 flex-wrap p-3 rounded-3 bg-white bg-opacity-10 mb-4">
                    {[['bi-truck', 'Free Shipping'], ['bi-shield-check', '2-Year Warranty'], ['bi-arrow-repeat', '30-Day Returns']].map(([icon, txt]) => (
                      <div key={txt} className="d-flex align-items-center gap-2">
                        <i className={`bi ${icon} text-primary`} />
                        <span className="text-secondary small">{txt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="d-flex gap-3 flex-wrap">
                  <Link href={`/products/form?id=${product.id}`} className="btn btn-primary flex-fill fw-bold py-2">
                    <i className="bi bi-pencil-square me-2" />Edit Product
                  </Link>
                  <button onClick={handleDelete} className="btn btn-outline-danger fw-semibold px-4">
                    <i className="bi bi-trash3" />
                  </button>
                  <Link href="/products" className="btn btn-outline-secondary fw-semibold px-4">
                    <i className="bi bi-arrow-left" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

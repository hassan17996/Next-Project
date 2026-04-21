import { useRouter } from 'next/router';
import { deleteProduct } from '@/services/productService';

export default function ProductCard({ product, onDelete, onBuy, purchasedQty = 0 }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product.id);
      onDelete(product.id);
    } catch {
      alert('Failed to delete product.');
    }
  };

  const handleBuy = () => {
    if (product.stock <= 0) return;
    if (onBuy) onBuy(product);
  };

  return (
    <div className="card product-card h-100 bg-dark border-secondary text-light overflow-hidden">
      <div className="img-cover-wrapper" style={{ paddingTop: '62%' }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className="card-img-zoom"
          onError={e => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
        />
        <span className="card-price-badge">${Number(product.price).toFixed(2)}</span>
      </div>

      <div className="card-body d-flex flex-column gap-2 p-3">
        <h6 className="card-title fw-bold mb-0 text-light">{product.title}</h6>
        <p className="card-text text-secondary small flex-grow-1">
          {product.description.length > 90
            ? product.description.slice(0, 90) + '...'
            : product.description}
        </p>

        {/* Stock + purchased badge */}
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'} small`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
          {purchasedQty > 0 && (
            <span className="badge bg-primary small">
              <i className="bi bi-cart-check me-1" />Bought: {purchasedQty}
            </span>
          )}
        </div>

        {/* Buy button */}
        <button
          onClick={handleBuy}
          disabled={product.stock <= 0}
          className={`btn btn-sm fw-semibold w-100 ${product.stock > 0 ? 'btn-success' : 'btn-secondary'}`}
        >
          {product.stock > 0
            ? <><i className="bi bi-cart-plus me-1" />Buy Now</>
            : <><i className="bi bi-x-circle me-1" />Out of Stock</>}
        </button>

        <div className="d-flex gap-2 flex-wrap">
          <button
            onClick={() => router.push(`/products/${product.id}`)}
            className="btn btn-outline-primary btn-sm flex-fill fw-semibold"
          >
            <i className="bi bi-eye me-1" />Details
          </button>
          <button
            onClick={() => router.push(`/products/form?id=${product.id}`)}
            className="btn btn-outline-warning btn-sm fw-semibold px-3"
          >
            <i className="bi bi-pencil" />
          </button>
          <button
            onClick={handleDelete}
            className="btn btn-outline-danger btn-sm fw-semibold px-3"
          >
            <i className="bi bi-trash3" />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useRouter } from 'next/router';
import { deleteProduct } from '@/services/productService';

export default function ProductCard({ product, onDelete }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Delete "${product.title}"?`)) return;
    try {
      await deleteProduct(product._id);
      onDelete(product._id);
    } catch {
      alert('Failed to delete product.');
    }
  };

  return (
    <div className="card product-card h-100 bg-dark border-secondary text-light overflow-hidden">
      <div className="img-cover-wrapper" style={{ paddingTop: '62%' }}>
        <img
          src={product.thumbnail || 'https://placehold.co/600x400?text=No+Image'}
          alt={product.title}
          className="card-img-zoom"
          onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=No+Image'; }}
        />
        <span className="card-price-badge">${Number(product.price).toFixed(2)}</span>
      </div>

      <div className="card-body d-flex flex-column gap-2 p-3">
        <span className="badge bg-primary bg-opacity-25 text-primary align-self-start small">{product.category}</span>
        <h6 className="card-title fw-bold mb-0 text-light">{product.title}</h6>
        <p className="card-text text-secondary small flex-grow-1">
          {product.description.length > 90
            ? product.description.slice(0, 90) + '…'
            : product.description}
        </p>

        <div className="d-flex gap-2 flex-wrap mt-auto">
          <button
            onClick={() => router.push(`/products/${product._id}`)}
            className="btn btn-outline-primary btn-sm flex-fill fw-semibold"
          >
            <i className="bi bi-eye me-1" />See More
          </button>
          <button
            onClick={() => router.push(`/products/form?id=${product._id}`)}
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

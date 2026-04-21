import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { createProduct, updateProduct } from '@/services/productService';

const EMPTY = { name: '', description: '', price: '', stock: '', image: '', category: '' };

function toFormShape(product) {
  if (!product) return EMPTY;
  return {
    name: product.title || '',
    description: product.description || '',
    price: product.price || '',
    stock: product.stock || '',
    image: product.thumbnail || '',
    category: product.category || '',
  };
}

export default function ProductForm({ initial }) {
  const router = useRouter();
  const isEdit = !!initial;
  const [form, setForm] = useState(toFormShape(initial));
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => { setForm(toFormShape(initial)); }, [initial]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Product name is required.';
    if (!form.description.trim()) e.description = 'Description is required.';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0)
      e.price = 'Enter a valid price greater than 0.';
    if (form.stock === '' || isNaN(form.stock) || Number(form.stock) < 0)
      e.stock = 'Enter a valid stock quantity (0 or more).';
    if (form.image.trim()) {
      try { new URL(form.image); } catch { e.image = 'Enter a valid URL.'; }
    }
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const payload = {
        title: form.name,
        description: form.description,
        price: parseFloat(form.price),
        stock: parseInt(form.stock, 10),
        thumbnail: form.image,
        category: form.category || 'General',
      };
      if (isEdit) {
        await updateProduct(initial._id, payload);
        setSuccess('Product updated successfully!');
      } else {
        await createProduct(payload);
        setSuccess('Product created successfully!');
        setForm(EMPTY);
      }
      setTimeout(() => router.push('/products'), 1200);
    } catch (err) {
      setErrors({ global: err.message || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ label, name, type = 'text', placeholder, rows }) => (
    <div className="mb-3">
      <label className="form-label fw-semibold text-secondary small">{label}</label>
      {rows ? (
        <textarea
          name={name} value={form[name]} onChange={handleChange}
          rows={rows} placeholder={placeholder}
          className={`form-control bg-dark text-light border-secondary ${errors[name] ? 'is-invalid' : ''}`}
        />
      ) : (
        <input
          type={type} name={name} value={form[name]} onChange={handleChange}
          placeholder={placeholder}
          className={`form-control bg-dark text-light border-secondary ${errors[name] ? 'is-invalid' : ''}`}
        />
      )}
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="mx-auto" style={{ maxWidth: 600 }}>
      <div className="card bg-dark border-secondary text-light p-4">
        <div className="d-flex align-items-center gap-3 mb-4">
          <div className="p-3 rounded-3 bg-primary bg-opacity-10">
            <i className={`bi ${isEdit ? 'bi-pencil-square' : 'bi-bag-plus'} text-primary fs-4`} />
          </div>
          <div>
            <h4 className="mb-0 fw-bold text-light">{isEdit ? 'Edit Product' : 'Add New Product'}</h4>
            <p className="mb-0 text-secondary small">{isEdit ? 'Update the fields below' : 'Fill in the details below'}</p>
          </div>
        </div>

        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2">
            <i className="bi bi-check-circle-fill" />{success}
          </div>
        )}
        {errors.global && (
          <div className="alert alert-danger d-flex align-items-center gap-2">
            <i className="bi bi-exclamation-triangle-fill" />{errors.global}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Field label="Product Name" name="name" placeholder="e.g. Wireless Headphones" />
          <Field label="Description" name="description" placeholder="Short product description…" rows={3} />
          <div className="row g-3 mb-3">
            <div className="col-6">
              <Field label="Price (USD)" name="price" type="number" placeholder="e.g. 99.99" />
            </div>
            <div className="col-6">
              <Field label="Stock Quantity" name="stock" type="number" placeholder="e.g. 50" />
            </div>
          </div>
          <Field label="Category" name="category" placeholder="e.g. Audio, Peripherals…" />
          <Field label="Image URL" name="image" type="url" placeholder="https://example.com/image.jpg" />

          {form.image && (() => { try { new URL(form.image); return true; } catch { return false; } })() && (
            <div className="mb-3">
              <label className="form-label fw-semibold text-secondary small">Image Preview</label>
              <img
                src={form.image} alt="preview"
                className="w-100 rounded border border-secondary"
                style={{ maxHeight: 220, objectFit: 'cover' }}
                onError={(e) => (e.target.style.display = 'none')}
              />
            </div>
          )}

          <div className="d-flex gap-3 mt-4">
            <button type="button" onClick={() => router.back()} className="btn btn-outline-secondary flex-fill fw-semibold">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary flex-fill fw-bold">
              {loading
                ? <><span className="spinner-border spinner-border-sm me-2" />Saving…</>
                : isEdit ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

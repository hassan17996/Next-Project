const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://dummyjson.com';

export async function getAllProducts() {
  const countRes = await fetch(`${BASE_URL}/products?limit=1`);
  if (!countRes.ok) throw new Error('Failed to fetch products');
  const { total } = await countRes.json();

  const res = await fetch(`${BASE_URL}/products?limit=${total}&skip=0`);
  if (!res.ok) throw new Error('Failed to fetch products');
  const json = await res.json();
  return json.products;
}

export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch product with id ${id}`);
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${BASE_URL}/products/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create product');
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete product');
  return true;
}

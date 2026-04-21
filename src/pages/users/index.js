import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

// ISR — revalidate every 30 seconds
export async function getStaticProps() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/users`);
    const json = await res.json();
    return {
      props: { initialUsers: json.data || [] },
      revalidate: 30,
    };
  } catch {
    return { props: { initialUsers: [] }, revalidate: 30 };
  }
}

export default function UsersPage({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'user', avatar: '' });
  const [formError, setFormError] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditUser(null);
    setForm({ name: '', email: '', role: 'user', avatar: '' });
    setFormError('');
    setShowForm(true);
  };

  const openEdit = (user) => {
    setEditUser(user);
    setForm({ name: user.name, email: user.email, role: user.role, avatar: user.avatar || '' });
    setFormError('');
    setShowForm(true);
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete user "${name}"?`)) return;
    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch {
      alert('Failed to delete user.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.name.trim() || !form.email.trim()) {
      setFormError('Name and email are required.');
      return;
    }
    setFormLoading(true);
    try {
      if (editUser) {
        const res = await fetch(`/api/users/${editUser._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message);
        setUsers((prev) => prev.map((u) => (u._id === editUser._id ? json.data : u)));
      } else {
        const res = await fetch('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.message);
        setUsers((prev) => [json.data, ...prev]);
      }
      setShowForm(false);
    } catch (err) {
      setFormError(err.message || 'Something went wrong.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <>
      <Head><title>Users — SHNGILILA</title></Head>

      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-5">
            <div>
              <p className="text-primary fw-semibold text-uppercase small mb-1">Management · ISR</p>
              <h2 className="fw-bold text-light mb-1">All Users</h2>
              <p className="text-secondary mb-0">{filtered.length} user{filtered.length !== 1 ? 's' : ''} found</p>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary text-secondary">
                  <i className="bi bi-search" />
                </span>
                <input
                  type="text" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search users…"
                  className="form-control bg-dark text-light border-secondary"
                />
              </div>
              <button onClick={openCreate} className="btn btn-primary fw-semibold text-nowrap">
                <i className="bi bi-person-plus me-1" />Add User
              </button>
            </div>
          </div>

          {/* Inline Form */}
          {showForm && (
            <div className="card bg-dark border-primary mb-5 p-4">
              <h5 className="fw-bold text-light mb-3">
                <i className={`bi ${editUser ? 'bi-pencil-square' : 'bi-person-plus'} me-2 text-primary`} />
                {editUser ? 'Edit User' : 'Create New User'}
              </h5>
              {formError && (
                <div className="alert alert-danger py-2 small">{formError}</div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label text-secondary small fw-semibold">Name</label>
                    <input
                      type="text" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="form-control bg-dark text-light border-secondary"
                      placeholder="Full name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-secondary small fw-semibold">Email</label>
                    <input
                      type="email" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="form-control bg-dark text-light border-secondary"
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-secondary small fw-semibold">Role</label>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                      className="form-select bg-dark text-light border-secondary"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-secondary small fw-semibold">Avatar URL (optional)</label>
                    <input
                      type="url" value={form.avatar}
                      onChange={(e) => setForm({ ...form, avatar: e.target.value })}
                      className="form-control bg-dark text-light border-secondary"
                      placeholder="https://…"
                    />
                  </div>
                </div>
                <div className="d-flex gap-2 mt-4">
                  <button type="submit" disabled={formLoading} className="btn btn-primary fw-bold px-4">
                    {formLoading
                      ? <><span className="spinner-border spinner-border-sm me-2" />Saving…</>
                      : editUser ? 'Update User' : 'Create User'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="btn btn-outline-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Users Table */}
          {filtered.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle border-secondary">
                <thead className="text-secondary small text-uppercase">
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Purchases</th>
                    <th>Total Spent</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((user) => {
                    const totalSpent = (user.purchasedProducts || []).reduce(
                      (sum, p) => sum + p.price, 0
                    );
                    return (
                      <tr key={user._id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
                              alt={user.name}
                              className="rounded-circle border border-secondary"
                              width={40} height={40}
                              style={{ objectFit: 'cover', background: '#1a1a1a' }}
                            />
                            <div>
                              <div className="fw-semibold text-light">{user.name}</div>
                              <div className="text-secondary small">
                                {new Date(user.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="text-secondary">{user.email}</td>
                        <td>
                          <span className={`badge ${user.role === 'admin' ? 'bg-primary bg-opacity-25 text-primary' : 'bg-secondary bg-opacity-25 text-secondary'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="text-light">{(user.purchasedProducts || []).length}</td>
                        <td className="text-primary fw-semibold">${totalSpent.toFixed(2)}</td>
                        <td>
                          <div className="d-flex gap-2 justify-content-end">
                            <Link href={`/users/${user._id}`} className="btn btn-sm btn-outline-primary">
                              <i className="bi bi-eye" />
                            </Link>
                            <button onClick={() => openEdit(user)} className="btn btn-sm btn-outline-warning">
                              <i className="bi bi-pencil" />
                            </button>
                            <button onClick={() => handleDelete(user._id, user.name)} className="btn btn-sm btn-outline-danger">
                              <i className="bi bi-trash3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-5">
              <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4" style={{ width: 80, height: 80 }}>
                <i className="bi bi-people text-primary fs-2" />
              </div>
              <h5 className="fw-bold text-light">No users found</h5>
              <p className="text-secondary">{search ? 'Try a different search.' : 'Add your first user.'}</p>
              {!search && (
                <button onClick={openCreate} className="btn btn-primary fw-semibold">
                  <i className="bi bi-person-plus me-2" />Add First User
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

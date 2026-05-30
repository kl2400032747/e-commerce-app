import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiX, FiSave } from 'react-icons/fi';

const CATEGORIES = ['Electronics', 'Clothing', 'Footwear', 'Accessories', 'Sports', 'Kitchen', 'Beauty', 'Books', 'Other'];
const EMPTY = { name: '', description: '', price: '', originalPrice: '', category: 'Electronics', brand: '', stock: '', images: '', tags: '', featured: false };

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products/admin/all');
      setProducts(data.products);
    } catch (err) { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm(EMPTY); setShowModal(true); };
  const openEdit = (p) => {
    setEditing(p._id);
    setForm({ name: p.name, description: p.description, price: p.price, originalPrice: p.originalPrice || '', category: p.category, brand: p.brand || '', stock: p.stock, images: p.images?.join(', ') || '', tags: p.tags?.join(', ') || '', featured: p.featured || false });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), originalPrice: Number(form.originalPrice) || 0, stock: Number(form.stock), images: form.images.split(',').map(s => s.trim()).filter(Boolean), tags: form.tags.split(',').map(s => s.trim()).filter(Boolean) };
      if (editing) { await API.put(`/products/${editing}`, payload); toast.success('Product updated!'); }
      else { await API.post('/products', payload); toast.success('Product created!'); }
      setShowModal(false);
      fetchProducts();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try { await API.delete(`/products/${id}`); toast.success('Product deleted'); fetchProducts(); }
    catch (err) { toast.error('Delete failed'); }
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">{products.length} total products</p>
        </div>
        <button onClick={openCreate} className="btn btn-primary"><FiPlus /> Add Product</button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 20, maxWidth: 340 }}>
        <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ paddingLeft: 36 }} />
      </div>

      {loading ? <div className="loading-center"><div className="spinner" /></div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <img src={p.images?.[0]} alt={p.name} style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', background: '#1a1a1a', flex: '0 0 auto' }} />
                      <div>
                        <p style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</p>
                        <p style={{ color: '#666', fontSize: 11 }}>{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-muted">{p.category}</span></td>
                  <td>
                    <span style={{ fontWeight: 700 }}>₹{p.price.toLocaleString()}</span>
                    {p.originalPrice > p.price && <span style={{ color: '#555', fontSize: 11, textDecoration: 'line-through', marginLeft: 4 }}>₹{p.originalPrice}</span>}
                  </td>
                  <td><span style={{ color: p.stock === 0 ? '#ff4444' : p.stock < 10 ? '#ffbb33' : '#00c851', fontWeight: 700 }}>{p.stock}</span></td>
                  <td style={{ color: '#888', fontSize: 13 }}>⭐ {p.rating?.toFixed(1)}</td>
                  <td><span className={`badge badge-${p.isActive ? 'success' : 'danger'}`}>{p.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td>{p.featured ? <span className="badge badge-warning">Yes</span> : <span style={{ color: '#555', fontSize: 12 }}>No</span>}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => openEdit(p)} className="btn btn-secondary btn-sm"><FiEdit2 size={12} /></button>
                      <button onClick={() => handleDelete(p._id, p.name)} className="btn btn-danger btn-sm"><FiTrash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: 16, width: '100%', maxWidth: 680, maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 28px', borderBottom: '1px solid #1a1a1a', position: 'sticky', top: 0, background: '#141414', zIndex: 1 }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>{editing ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setShowModal(false)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#888', borderRadius: 8, padding: 8, cursor: 'pointer' }}><FiX /></button>
            </div>
            <form onSubmit={handleSave} style={{ padding: 28 }}>
              <div className="grid-2" style={{ gap: 16 }}>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">Product Name *</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required placeholder="Premium Wireless Headphones" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">Description *</label>
                  <textarea rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required placeholder="Product description..." />
                </div>
                <div className="form-group">
                  <label className="form-label">Price (₹) *</label>
                  <input type="number" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} required placeholder="2999" min="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Original Price (₹)</label>
                  <input type="number" value={form.originalPrice} onChange={e => setForm(p => ({ ...p, originalPrice: e.target.value }))} placeholder="4999" min="0" />
                </div>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Brand</label>
                  <input value={form.brand} onChange={e => setForm(p => ({ ...p, brand: e.target.value }))} placeholder="SoundMax" />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock Quantity *</label>
                  <input type="number" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} required placeholder="50" min="0" />
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 24 }}>
                  <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} style={{ width: 'auto' }} />
                  <label htmlFor="featured" style={{ color: '#f5f5f5', fontSize: 14, cursor: 'pointer' }}>Mark as Featured</label>
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">Image URLs (comma-separated)</label>
                  <input value={form.images} onChange={e => setForm(p => ({ ...p, images: e.target.value }))} placeholder="https://..." />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label className="form-label">Tags (comma-separated)</label>
                  <input value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} placeholder="audio, wireless, headphones" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}><FiSave /> {saving ? 'Saving...' : editing ? 'Update Product' : 'Create Product'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;

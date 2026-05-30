import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import { toast } from 'react-toastify';
import { FiSearch, FiEdit2, FiUserX, FiUserCheck, FiX, FiSave } from 'react-icons/fi';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: 'user', isActive: true });
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/users');
      setUsers(data.users);
    } catch (err) { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  const openEdit = (u) => {
    setSelectedUser(u);
    setEditForm({ name: u.name, email: u.email, role: u.role, isActive: u.isActive });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.put(`/users/${selectedUser._id}`, editForm);
      toast.success('User updated!');
      setSelectedUser(null);
      fetchUsers();
    } catch (err) { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const handleToggleActive = async (u) => {
    try {
      await API.put(`/users/${u._id}`, { ...u, isActive: !u.isActive });
      toast.success(`User ${u.isActive ? 'deactivated' : 'activated'}`);
      fetchUsers();
    } catch (err) { toast.error('Failed'); }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const adminCount = users.filter(u => u.role === 'admin').length;
  const activeCount = users.filter(u => u.isActive).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} total · {adminCount} admins · {activeCount} active</p>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total Users', value: users.length, color: '#33b5e5' },
          { label: 'Admins', value: adminCount, color: '#ff4500' },
          { label: 'Active', value: activeCount, color: '#00c851' },
          { label: 'Inactive', value: users.length - activeCount, color: '#ff4444' },
        ].map((s, i) => (
          <div key={i} style={{ background: '#141414', border: '1px solid #1a1a1a', borderRadius: 10, padding: '16px 20px' }}>
            <p style={{ color: '#666', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</p>
            <p style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 20, maxWidth: 340 }}>
        <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555' }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or email..." style={{ paddingLeft: 36 }} />
      </div>

      {loading ? <div className="loading-center"><div className="spinner" /></div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u._id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: u.role === 'admin' ? 'linear-gradient(135deg, #ff4500, #ff6a33)' : 'linear-gradient(135deg, #1a1a3e, #2a2a5e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white', flex: '0 0 auto' }}>
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ color: '#888', fontSize: 13 }}>{u.email}</td>
                  <td style={{ color: '#888', fontSize: 13 }}>{u.phone || '—'}</td>
                  <td><span className={`badge badge-${u.role === 'admin' ? 'primary' : 'muted'}`}>{u.role}</span></td>
                  <td style={{ color: '#888', fontSize: 12 }}>{new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td><span className={`badge badge-${u.isActive ? 'success' : 'danger'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => openEdit(u)} className="btn btn-secondary btn-sm" title="Edit"><FiEdit2 size={12} /></button>
                      <button onClick={() => handleToggleActive(u)} className={`btn btn-sm ${u.isActive ? 'btn-danger' : 'btn-success'}`} title={u.isActive ? 'Deactivate' : 'Activate'}>
                        {u.isActive ? <FiUserX size={12} /> : <FiUserCheck size={12} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 48, color: '#555' }}>No users found</div>
          )}
        </div>
      )}

      {/* Edit Modal */}
      {selectedUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: 16, width: '100%', maxWidth: 480 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 28px', borderBottom: '1px solid #1a1a1a' }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>Edit User</h2>
              <button onClick={() => setSelectedUser(null)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#888', borderRadius: 8, padding: 8, cursor: 'pointer' }}><FiX /></button>
            </div>
            <form onSubmit={handleSave} style={{ padding: 28 }}>
              {/* Avatar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, padding: 16, background: '#1a1a1a', borderRadius: 10 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #ff4500, #ff6a33)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, color: 'white' }}>
                  {selectedUser.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: 600 }}>{selectedUser.name}</p>
                  <p style={{ color: '#666', fontSize: 12 }}>ID: {selectedUser._id}</p>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input value={editForm.name} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" value={editForm.email} onChange={e => setEditForm(p => ({ ...p, email: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select value={editForm.role} onChange={e => setEditForm(p => ({ ...p, role: e.target.value }))}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input type="checkbox" id="isActive" checked={editForm.isActive} onChange={e => setEditForm(p => ({ ...p, isActive: e.target.checked }))} style={{ width: 'auto' }} />
                <label htmlFor="isActive" style={{ color: '#f5f5f5', fontSize: 14, cursor: 'pointer' }}>Account Active</label>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" onClick={() => setSelectedUser(null)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}><FiSave /> {saving ? 'Saving...' : 'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;

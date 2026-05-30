import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiPhone, FiMapPin, FiLock, FiSave } from 'react-icons/fi';

const ProfilePage = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '', phone: user?.phone || '',
    address: { street: user?.address?.street || '', city: user?.address?.city || '', state: user?.address?.state || '', zip: user?.address?.zip || '', country: user?.address?.country || 'India' }
  });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirm: '' });

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.put('/auth/profile', profile);
      updateUser(data.user);
      toast.success('Profile updated!');
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    finally { setLoading(false); }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirm) return toast.error('Passwords do not match');
    if (passwords.newPassword.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      await API.put('/auth/password', { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      toast.success('Password changed! Please login again.');
      logout();
      navigate('/login');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setLoading(false); }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <FiUser /> },
    { id: 'address', label: 'Address', icon: <FiMapPin /> },
    { id: 'password', label: 'Security', icon: <FiLock /> },
  ];

  return (
    <div><Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 28 }}>
          {/* Sidebar */}
          <div>
            <div className="card" style={{ padding: 24, textAlign: 'center', marginBottom: 16 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #ff4500, #ff6a33)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 28, fontWeight: 800, fontFamily: 'Syne', color: 'white' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 800, marginBottom: 4 }}>{user?.name}</h3>
              <p style={{ color: '#666', fontSize: 13 }}>{user?.email}</p>
              <span className={`badge badge-${user?.role === 'admin' ? 'primary' : 'muted'}`} style={{ marginTop: 8 }}>{user?.role}</span>
            </div>
            <div className="card" style={{ overflow: 'hidden' }}>
              {tabs.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '14px 20px', background: tab === t.id ? 'rgba(255,69,0,0.08)' : 'none', borderLeft: `3px solid ${tab === t.id ? '#ff4500' : 'transparent'}`, color: tab === t.id ? '#ff4500' : '#888', fontSize: 14, fontWeight: tab === t.id ? 600 : 400, cursor: 'pointer', border: 'none', textAlign: 'left', borderBottom: '1px solid #1a1a1a' }}>
                  {t.icon} {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="card" style={{ padding: 32 }}>
            {tab === 'profile' && (
              <>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, marginBottom: 24 }}>Personal Information</h2>
                <form onSubmit={handleProfileSave}>
                  <div className="grid-2" style={{ gap: 16, marginBottom: 0 }}>
                    <div className="form-group">
                      <label className="form-label"><FiUser size={12} style={{ marginRight: 6 }} />Full Name</label>
                      <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} placeholder="Full Name" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label"><FiMail size={12} style={{ marginRight: 6 }} />Email</label>
                      <input value={user?.email} disabled style={{ opacity: 0.5 }} />
                    </div>
                    <div className="form-group">
                      <label className="form-label"><FiPhone size={12} style={{ marginRight: 6 }} />Phone</label>
                      <input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} placeholder="9876543210" />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={loading}><FiSave /> {loading ? 'Saving...' : 'Save Changes'}</button>
                </form>
              </>
            )}

            {tab === 'address' && (
              <>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, marginBottom: 24 }}>Default Address</h2>
                <form onSubmit={handleProfileSave}>
                  <div className="form-group">
                    <label className="form-label">Street Address</label>
                    <input value={profile.address.street} onChange={e => setProfile(p => ({ ...p, address: { ...p.address, street: e.target.value } }))} placeholder="123, Main Street" />
                  </div>
                  <div className="grid-2" style={{ gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input value={profile.address.city} onChange={e => setProfile(p => ({ ...p, address: { ...p.address, city: e.target.value } }))} placeholder="Mumbai" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">State</label>
                      <input value={profile.address.state} onChange={e => setProfile(p => ({ ...p, address: { ...p.address, state: e.target.value } }))} placeholder="Maharashtra" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">PIN Code</label>
                      <input value={profile.address.zip} onChange={e => setProfile(p => ({ ...p, address: { ...p.address, zip: e.target.value } }))} placeholder="400001" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <input value="India" disabled style={{ opacity: 0.5 }} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={loading}><FiSave /> {loading ? 'Saving...' : 'Save Address'}</button>
                </form>
              </>
            )}

            {tab === 'password' && (
              <>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 20, marginBottom: 24 }}>Change Password</h2>
                <form onSubmit={handlePasswordChange} style={{ maxWidth: 400 }}>
                  {[['currentPassword', 'Current Password'], ['newPassword', 'New Password'], ['confirm', 'Confirm New Password']].map(([key, label]) => (
                    <div className="form-group" key={key}>
                      <label className="form-label">{label}</label>
                      <input type="password" value={passwords[key]} onChange={e => setPasswords(p => ({ ...p, [key]: e.target.value }))} placeholder="••••••••" required />
                    </div>
                  ))}
                  <button type="submit" className="btn btn-primary" disabled={loading}><FiLock /> {loading ? 'Updating...' : 'Change Password'}</button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer /></div>
  );
};

export default ProfilePage;

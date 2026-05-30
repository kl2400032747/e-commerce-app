import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiGrid, FiPackage, FiShoppingBag, FiUsers, FiLogOut, FiMenu, FiX, FiExternalLink } from 'react-icons/fi';
import { MdAdminPanelSettings } from 'react-icons/md';

const navItems = [
  { path: '/admin', label: 'Dashboard', icon: <FiGrid size={18} />, exact: true },
  { path: '/admin/products', label: 'Products', icon: <FiPackage size={18} /> },
  { path: '/admin/orders', label: 'Orders', icon: <FiShoppingBag size={18} /> },
  { path: '/admin/users', label: 'Users', icon: <FiUsers size={18} /> },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a0a' }}>
      {/* Sidebar */}
      <aside style={{
        width: collapsed ? 64 : 240, background: '#0d0d0d', borderRight: '1px solid #1a1a1a',
        display: 'flex', flexDirection: 'column', transition: 'width 0.25s ease', overflow: 'hidden', flex: '0 0 auto', position: 'sticky', top: 0, height: '100vh'
      }}>
        {/* Logo */}
        <div style={{ padding: collapsed ? '20px 16px' : '20px 24px', borderBottom: '1px solid #1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 64 }}>
          {!collapsed && (
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, color: '#ff4500' }}>
              SHOP<span style={{ color: '#f5f5f5' }}>NOW</span>
              <div style={{ fontSize: 10, color: '#555', fontFamily: 'DM Sans', fontWeight: 400, marginTop: 1 }}>ADMIN PANEL</div>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#888', borderRadius: 8, padding: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', flex: '0 0 auto' }}>
            {collapsed ? <FiMenu size={16} /> : <FiX size={16} />}
          </button>
        </div>

        {/* Admin Info */}
        {!collapsed && (
          <div style={{ padding: '16px 24px', borderBottom: '1px solid #1a1a1a' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #ff4500, #ff6a33)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, color: 'white', flex: '0 0 auto' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</div>
                <div style={{ fontSize: 11, color: '#ff4500', fontWeight: 600 }}>Administrator</div>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 0' }}>
          {navItems.map(item => {
            const active = isActive(item.path, item.exact);
            return (
              <Link key={item.path} to={item.path}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 20px' : '12px 24px', color: active ? '#ff4500' : '#666', background: active ? 'rgba(255,69,0,0.08)' : 'transparent', borderLeft: `3px solid ${active ? '#ff4500' : 'transparent'}`, fontSize: 14, fontWeight: active ? 600 : 400, transition: 'all 0.2s', marginBottom: 2 }}
                title={collapsed ? item.label : ''}>
                <span style={{ flex: '0 0 auto' }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div style={{ padding: '12px 0', borderTop: '1px solid #1a1a1a' }}>
          <Link to="/" target="_blank"
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 20px' : '12px 24px', color: '#666', fontSize: 13 }}
            title={collapsed ? 'View Store' : ''}>
            <FiExternalLink size={16} />
            {!collapsed && 'View Store'}
          </Link>
          <button onClick={() => { logout(); navigate('/login'); }}
            style={{ display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 20px' : '12px 24px', color: '#ff4444', fontSize: 13, background: 'none', width: '100%', cursor: 'pointer' }}
            title={collapsed ? 'Logout' : ''}>
            <FiLogOut size={16} />
            {!collapsed && 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflow: 'auto' }}>
        {/* Top bar */}
        <div style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a', padding: '0 32px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#555', fontSize: 13 }}>
            <MdAdminPanelSettings style={{ color: '#ff4500' }} />
            <span>Admin</span>
            <span>/</span>
            <span style={{ color: '#f5f5f5' }}>{navItems.find(n => isActive(n.path, n.exact))?.label || 'Dashboard'}</span>
          </div>
          <div style={{ fontSize: 12, color: '#555' }}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
        </div>
        <div style={{ padding: 32 }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;

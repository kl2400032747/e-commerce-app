import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch, FiLogOut, FiPackage, FiSettings } from 'react-icons/fi';
import { MdAdminPanelSettings } from 'react-icons/md';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/products?search=${search}`); setSearch(''); }
  };

  return (
    <nav style={{ background: '#0d0d0d', borderBottom: '1px solid #1a1a1a', position: 'sticky', top: 0, zIndex: 1000 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 20 }}>
        <Link to="/" style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22, color: '#ff4500', flex: '0 0 auto' }}>
          SHOP<span style={{ color: '#f5f5f5' }}>NOW</span>
        </Link>

        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: 420, position: 'relative' }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." style={{ paddingRight: 40, background: '#1a1a1a', borderRadius: 8 }} />
          <button type="submit" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', color: '#888' }}>
            <FiSearch />
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: '0 0 auto' }}>
          <Link to="/products" style={{ color: '#aaa', fontSize: 14, fontWeight: 500, display: 'none' }} className="nav-link">Products</Link>

          <Link to="/cart" style={{ position: 'relative', color: '#f5f5f5', display: 'flex', alignItems: 'center' }}>
            <FiShoppingCart size={22} />
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: -8, right: -8, background: '#ff4500', color: 'white', borderRadius: '50%', width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div style={{ position: 'relative' }}>
              <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#f5f5f5', borderRadius: 8, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
                <FiUser size={16} />
                <span style={{ maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name.split(' ')[0]}</span>
              </button>
              {dropdownOpen && (
                <div style={{ position: 'absolute', right: 0, top: '110%', background: '#141414', border: '1px solid #222', borderRadius: 10, minWidth: 180, zIndex: 100, overflow: 'hidden' }}>
                  <Link to="/profile" onClick={() => setDropdownOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#f5f5f5', fontSize: 14, borderBottom: '1px solid #222' }}><FiSettings size={14} /> Profile</Link>
                  <Link to="/orders" onClick={() => setDropdownOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#f5f5f5', fontSize: 14, borderBottom: '1px solid #222' }}><FiPackage size={14} /> My Orders</Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setDropdownOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#ff4500', fontSize: 14, borderBottom: '1px solid #222' }}><MdAdminPanelSettings size={16} /> Admin Panel</Link>
                  )}
                  <button onClick={() => { logout(); setDropdownOpen(false); navigate('/'); }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', color: '#ff4444', fontSize: 14, width: '100%', background: 'none', textAlign: 'left' }}><FiLogOut size={14} /> Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

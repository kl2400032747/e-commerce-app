import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: '#0d0d0d', borderTop: '1px solid #1a1a1a', padding: '48px 0 24px', marginTop: 80 }}>
    <div className="container">
      <div className="grid-4" style={{ marginBottom: 40 }}>
        <div>
          <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 22, color: '#ff4500', marginBottom: 12 }}>SHOP<span style={{ color: '#f5f5f5' }}>NOW</span></div>
          <p style={{ color: '#666', fontSize: 13, lineHeight: 1.7 }}>Your premium destination for quality products delivered to your doorstep.</p>
        </div>
        <div>
          <h4 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 14, fontSize: 14 }}>Quick Links</h4>
          {['/', '/products', '/cart', '/orders'].map((path, i) => (
            <Link key={i} to={path} style={{ display: 'block', color: '#666', fontSize: 13, marginBottom: 8, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#ff4500'} onMouseLeave={e => e.target.style.color = '#666'}>
              {['Home', 'Products', 'Cart', 'My Orders'][i]}
            </Link>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 14, fontSize: 14 }}>Categories</h4>
          {['Electronics', 'Clothing', 'Footwear', 'Accessories'].map((cat, i) => (
            <Link key={i} to={`/products?category=${cat}`} style={{ display: 'block', color: '#666', fontSize: 13, marginBottom: 8, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#ff4500'} onMouseLeave={e => e.target.style.color = '#666'}>
              {cat}
            </Link>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 14, fontSize: 14 }}>Contact</h4>
          <p style={{ color: '#666', fontSize: 13, lineHeight: 1.8 }}>
            📧 support@shopnow.com<br />
            📞 1800-123-4567<br />
            📍 Mumbai, India
          </p>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ color: '#444', fontSize: 12 }}>© 2024 ShopNow. All rights reserved.</p>
        <p style={{ color: '#444', fontSize: 12 }}>Built with React + Node.js + MongoDB</p>
      </div>
    </div>
  </footer>
);

export default Footer;

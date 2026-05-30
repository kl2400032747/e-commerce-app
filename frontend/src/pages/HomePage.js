import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import API from '../utils/api';
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw, FiHeadphones } from 'react-icons/fi';

const categories = [
  { name: 'Electronics', icon: '💻', color: '#1a1a3e' },
  { name: 'Footwear', icon: '👟', color: '#1a2e1a' },
  { name: 'Accessories', icon: '👜', color: '#2e1a1a' },
  { name: 'Sports', icon: '⚽', color: '#1a2a2e' },
  { name: 'Kitchen', icon: '🍳', color: '#2e2a1a' },
  { name: 'Beauty', icon: '✨', color: '#2e1a2e' },
];

const features = [
  { icon: <FiTruck size={24} />, title: 'Free Delivery', desc: 'On orders over ₹999' },
  { icon: <FiShield size={24} />, title: 'Secure Payment', desc: '100% safe transactions' },
  { icon: <FiRefreshCw size={24} />, title: 'Easy Returns', desc: '30-day return policy' },
  { icon: <FiHeadphones size={24} />, title: '24/7 Support', desc: 'Always here to help' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/products?featured=true&limit=8').then(res => {
      setFeatured(res.data.products);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a00 50%, #0a0a0a 100%)', padding: '80px 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', right: '10%', transform: 'translateY(-50%)', width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,69,0,0.15) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: 60 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'inline-block', background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.3)', borderRadius: 99, padding: '6px 16px', fontSize: 12, color: '#ff4500', fontWeight: 600, marginBottom: 20, textTransform: 'uppercase', letterSpacing: 1 }}>
              🔥 New Arrivals Available
            </div>
            <h1 style={{ fontFamily: 'Syne', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
              Shop The<br />
              <span style={{ color: '#ff4500' }}>Future</span> of<br />
              Retail
            </h1>
            <p style={{ color: '#888', fontSize: 16, lineHeight: 1.7, marginBottom: 32, maxWidth: 420 }}>
              Discover thousands of premium products with fast delivery, easy returns, and unbeatable prices.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Link to="/products" className="btn btn-primary btn-lg">Shop Now <FiArrowRight /></Link>
              <Link to="/products?featured=true" className="btn btn-secondary btn-lg">View Featured</Link>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 40 }}>
              {[['10K+', 'Products'], ['50K+', 'Customers'], ['4.8★', 'Rating']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, color: '#ff4500' }}>{val}</div>
                  <div style={{ fontSize: 12, color: '#666' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: 340, height: 340 }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(255,69,0,0.2) 0%, transparent 70%)', borderRadius: '50%' }} />
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" alt="Hero"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '3px solid rgba(255,69,0,0.3)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '40px 0', borderBottom: '1px solid #1a1a1a' }}>
        <div className="container">
          <div className="grid-4">
            {features.map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 0' }}>
                <div style={{ color: '#ff4500', background: 'rgba(255,69,0,0.1)', padding: 12, borderRadius: 10, flex: '0 0 auto' }}>{f.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 14 }}>{f.title}</div>
                  <div style={{ color: '#666', fontSize: 12 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 8 }}>Shop by Category</h2>
            <p style={{ color: '#666', fontSize: 15 }}>Find exactly what you're looking for</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
            {categories.map((cat, i) => (
              <Link key={i} to={`/products?category=${cat.name}`}
                style={{ background: cat.color, border: '1px solid #2a2a2a', borderRadius: 12, padding: '24px 12px', textAlign: 'center', transition: 'all 0.25s', display: 'block' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#ff4500'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a2a'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#ccc' }}>{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '20px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
            <div>
              <h2 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 4 }}>Featured Products</h2>
              <p style={{ color: '#666', fontSize: 14 }}>Handpicked for you</p>
            </div>
            <Link to="/products" className="btn btn-secondary">View All <FiArrowRight /></Link>
          </div>
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Banner */}
      <section style={{ background: 'linear-gradient(135deg, #1a0a00, #2a0f00)', borderTop: '1px solid #2a1a0a', borderBottom: '1px solid #2a1a0a', padding: '60px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 36, fontWeight: 800, marginBottom: 12 }}>Get 20% Off Your First Order</h2>
          <p style={{ color: '#888', marginBottom: 24 }}>Sign up now and receive a special discount code</p>
          <Link to="/register" className="btn btn-primary btn-lg">Create Account</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Please enter email and password');
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.name}! 👋`);
      navigate(user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      // Show exact server error
      const msg = err.response?.data?.message || err.message || 'Login failed. Please try again.';
      toast.error(msg);
      console.error('Login error:', err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (type) => {
    if (type === 'admin') { setEmail('admin@store.com'); setPassword('admin123'); }
    else { setEmail('john@example.com'); setPassword('user123'); }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0a0a0a' }}>
      {/* Left panel */}
      <div style={{ flex: 1, background: 'linear-gradient(135deg, #1a0a00 0%, #0a0a0a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,69,0,0.15) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <Link to="/" style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 36, color: '#ff4500' }}>
            SHOP<span style={{ color: '#f5f5f5' }}>NOW</span>
          </Link>
          <h2 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 700, margin: '24px 0 12px' }}>Welcome Back!</h2>
          <p style={{ color: '#666', fontSize: 15, lineHeight: 1.7, maxWidth: 300, margin: '0 auto' }}>
            Sign in to continue shopping and track your orders.
          </p>

          {/* Demo buttons */}
          <div style={{ marginTop: 40 }}>
            <p style={{ color: '#555', fontSize: 12, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>Quick Demo Login</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button onClick={() => fillDemo('admin')}
                style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.3)', color: '#ff4500', padding: '10px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                🔴 Admin Login
              </button>
              <button onClick={() => fillDemo('user')}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2a2a2a', color: '#ccc', padding: '10px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                🔵 User Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div style={{ flex: '0 0 480px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, borderLeft: '1px solid #1a1a1a' }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Sign In</h1>
          <p style={{ color: '#666', fontSize: 14, marginBottom: 32 }}>
            Don't have an account? <Link to="/register" style={{ color: '#ff4500', fontWeight: 600 }}>Sign up free</Link>
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <FiMail style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" style={{ paddingLeft: 38 }} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ paddingLeft: 38, paddingRight: 38 }} required />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', color: '#555' }}>
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Credentials info */}
          <div style={{ marginTop: 24, padding: 16, background: '#141414', borderRadius: 10, border: '1px solid #1a1a1a' }}>
            <p style={{ fontSize: 12, color: '#666', marginBottom: 8, fontWeight: 600 }}>Demo Credentials:</p>
            <p style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>🔴 Admin: admin@store.com / admin123</p>
            <p style={{ fontSize: 12, color: '#888', marginBottom: 10 }}>🔵 User: john@example.com / user123</p>
            <p style={{ fontSize: 11, color: '#555', borderTop: '1px solid #222', paddingTop: 10 }}>
              Backend check:{' '}
              <a href="http://localhost:5000/api/health" target="_blank" rel="noreferrer" style={{ color: '#ff4500' }}>
                localhost:5000/api/health
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

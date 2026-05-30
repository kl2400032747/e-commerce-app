import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      toast.success('🎉 Account created successfully! Welcome!');
      navigate('/');
    } catch (err) {
      // Show the exact error from server
      const msg = err.response?.data?.message || err.message || 'Registration failed. Please try again.';
      toast.error(msg);
      console.error('Register error:', err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  const f = (key) => ({
    value: form[key],
    onChange: e => {
      setForm(p => ({ ...p, [key]: e.target.value }));
      if (errors[key]) setErrors(p => ({ ...p, [key]: '' }));
    }
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: '#0a0a0a' }}>
      {/* Left decorative panel */}
      <div style={{ flex: 1, background: 'linear-gradient(135deg, #0a0a1a 0%, #0a0a0a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, height: 400, background: 'radial-gradient(circle, rgba(255,69,0,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <Link to="/" style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 36, color: '#ff4500' }}>
            SHOP<span style={{ color: '#f5f5f5' }}>NOW</span>
          </Link>
          <h2 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 700, margin: '24px 0 12px' }}>Join Us Today!</h2>
          <p style={{ color: '#666', fontSize: 15, lineHeight: 1.7, maxWidth: 300, margin: '0 auto' }}>
            Create your account and enjoy exclusive member benefits.
          </p>
          <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 280, margin: '32px auto 0' }}>
            {['Free Shipping', 'Easy Returns', 'Track Orders', 'Secure Pay'].map((b, i) => (
              <div key={i} style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)', borderRadius: 8, padding: '10px', fontSize: 12, color: '#ff4500', fontWeight: 600 }}>✓ {b}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div style={{ flex: '0 0 480px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, borderLeft: '1px solid #1a1a1a' }}>
        <div style={{ width: '100%', maxWidth: 380 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Create Account</h1>
          <p style={{ color: '#666', fontSize: 14, marginBottom: 32 }}>
            Already have an account? <Link to="/login" style={{ color: '#ff4500', fontWeight: 600 }}>Sign in</Link>
          </p>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <div style={{ position: 'relative' }}>
                <FiUser style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type="text" placeholder="John Doe" style={{ paddingLeft: 38, borderColor: errors.name ? '#ff4444' : '' }} required {...f('name')} />
              </div>
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <div style={{ position: 'relative' }}>
                <FiMail style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type="email" placeholder="you@example.com" style={{ paddingLeft: 38, borderColor: errors.email ? '#ff4444' : '' }} required {...f('email')} />
              </div>
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone Number <span style={{ color: '#555' }}>(optional)</span></label>
              <div style={{ position: 'relative' }}>
                <FiPhone style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type="tel" placeholder="9876543210" style={{ paddingLeft: 38 }} {...f('phone')} />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label">Password * <span style={{ color: '#555', fontSize: 11 }}>(min 6 characters)</span></label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#555', pointerEvents: 'none' }} />
                <input type={showPass ? 'text' : 'password'} placeholder="••••••••" style={{ paddingLeft: 38, paddingRight: 38, borderColor: errors.password ? '#ff4444' : '' }} required {...f('password')} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', color: '#555' }}>
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading} style={{ marginTop: 8 }}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
                  Creating Account...
                </span>
              ) : 'Create Account'}
            </button>
          </form>

          <p style={{ fontSize: 12, color: '#555', textAlign: 'center', marginTop: 20 }}>
            By signing up you agree to our Terms & Privacy Policy
          </p>

          {/* Debug helper box */}
          <div style={{ marginTop: 24, padding: 14, background: '#141414', borderRadius: 10, border: '1px solid #1a1a1a' }}>
            <p style={{ fontSize: 11, color: '#555', marginBottom: 6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Having trouble?</p>
            <p style={{ fontSize: 12, color: '#666', lineHeight: 1.6 }}>
              Make sure the backend is running:<br />
              <a href="http://localhost:5000/api/health" target="_blank" rel="noreferrer" style={{ color: '#ff4500' }}>
                http://localhost:5000/api/health
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

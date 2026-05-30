import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { toast } from 'react-toastify';
import { FiCheck } from 'react-icons/fi';

const PAYMENT_METHODS = ['COD', 'Card', 'UPI', 'NetBanking'];

const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [payMethod, setPayMethod] = useState('COD');
  const [addr, setAddr] = useState({
    name: user?.name || '', phone: user?.phone || '',
    street: user?.address?.street || '', city: user?.address?.city || '',
    state: user?.address?.state || '', zip: user?.address?.zip || '', country: 'India'
  });

  const shipping = cartTotal >= 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const total = cartTotal + shipping + tax;

  const handlePlace = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return toast.error('Cart is empty');
    setLoading(true);
    try {
      const items = cart.map(i => ({ product: i._id, name: i.name, image: i.images?.[0], price: i.price, quantity: i.quantity }));
      const { data } = await API.post('/orders', { items, shippingAddress: addr, paymentMethod: payMethod, itemsTotal: cartTotal, shippingCharge: shipping, tax, totalAmount: total });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${data.order._id}`);
    } catch (err) { toast.error(err.response?.data?.message || 'Order failed'); }
    finally { setLoading(false); }
  };

  const f = (key) => ({ value: addr[key], onChange: e => setAddr(p => ({ ...p, [key]: e.target.value })) });

  return (
    <div><Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 28 }}>Checkout</h1>
        <form onSubmit={handlePlace}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28 }}>
            <div>
              {/* Shipping */}
              <div className="card" style={{ padding: 28, marginBottom: 20 }}>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, marginBottom: 20 }}>Shipping Address</h2>
                <div className="grid-2" style={{ gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input required placeholder="John Doe" {...f('name')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input required placeholder="9876543210" {...f('phone')} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <input required placeholder="123, Main Street, Apt 4B" {...f('street')} />
                </div>
                <div className="grid-2" style={{ gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input required placeholder="Mumbai" {...f('city')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input required placeholder="Maharashtra" {...f('state')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">PIN Code</label>
                    <input required placeholder="400001" {...f('zip')} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Country</label>
                    <input value="India" readOnly style={{ opacity: 0.6 }} />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="card" style={{ padding: 28 }}>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, marginBottom: 20 }}>Payment Method</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {PAYMENT_METHODS.map(m => (
                    <button key={m} type="button" onClick={() => setPayMethod(m)}
                      style={{ padding: '14px', borderRadius: 10, border: `2px solid ${payMethod === m ? '#ff4500' : '#2a2a2a'}`, background: payMethod === m ? 'rgba(255,69,0,0.08)' : '#1a1a1a', color: payMethod === m ? '#ff4500' : '#888', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      {payMethod === m && <FiCheck size={14} />} {m === 'COD' ? '💵 Cash on Delivery' : m === 'Card' ? '💳 Credit/Debit Card' : m === 'UPI' ? '📱 UPI' : '🏦 Net Banking'}
                    </button>
                  ))}
                </div>
                {payMethod === 'COD' && <p style={{ marginTop: 16, fontSize: 12, color: '#666' }}>Pay when your order is delivered to your doorstep</p>}
                {payMethod !== 'COD' && <p style={{ marginTop: 16, fontSize: 12, color: '#888', background: '#1a1a1a', padding: 14, borderRadius: 8 }}>🔒 Demo mode: Payment simulation only</p>}
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="card" style={{ padding: 24, position: 'sticky', top: 80 }}>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, marginBottom: 16 }}>Order Summary</h2>
                <div style={{ maxHeight: 260, overflowY: 'auto', marginBottom: 16 }}>
                  {cart.map(i => (
                    <div key={i._id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center' }}>
                      <img src={i.images?.[0]} alt={i.name} style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover', background: '#1a1a1a', flex: '0 0 auto' }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{i.name}</p>
                        <p style={{ fontSize: 12, color: '#666' }}>×{i.quantity}</p>
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>₹{(i.price * i.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[['Subtotal', `₹${cartTotal.toLocaleString()}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`], ['GST (18%)', `₹${tax.toLocaleString()}`]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888' }}>
                      <span>{k}</span><span style={{ color: v === 'FREE' ? '#00c851' : '#f5f5f5' }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>
                    <span>Total</span><span style={{ color: '#ff4500' }}>₹{total.toLocaleString()}</span>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading} style={{ marginTop: 16 }}>
                  {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;

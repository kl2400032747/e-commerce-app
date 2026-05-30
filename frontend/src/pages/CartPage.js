import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { toast } from 'react-toastify';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const shipping = cartTotal >= 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const total = cartTotal + shipping + tax;

  const handleCheckout = () => {
    if (!user) { toast.info('Please login to checkout'); navigate('/login'); return; }
    navigate('/checkout');
  };

  if (cart.length === 0) return (
    <div><Navbar />
      <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🛒</div>
        <h2 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Your cart is empty</h2>
        <p style={{ color: '#666', marginBottom: 28 }}>Looks like you haven't added anything yet</p>
        <Link to="/products" className="btn btn-primary btn-lg"><FiShoppingBag /> Start Shopping</Link>
      </div>
      <Footer /></div>
  );

  return (
    <div><Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800 }}>Shopping Cart <span style={{ color: '#ff4500' }}>({cart.length})</span></h1>
          <button onClick={() => { clearCart(); toast.info('Cart cleared'); }} style={{ background: 'none', color: '#ff4444', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
            <FiTrash2 size={14} /> Clear Cart
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 28 }}>
          {/* Cart Items */}
          <div>
            {cart.map(item => (
              <div key={item._id} className="card" style={{ display: 'flex', gap: 20, padding: 20, marginBottom: 12 }}>
                <div style={{ width: 90, height: 90, background: '#1a1a1a', borderRadius: 10, overflow: 'hidden', flex: '0 0 auto' }}>
                  <img src={item.images?.[0]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <Link to={`/products/${item._id}`} style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 15, marginBottom: 4, display: 'block' }}>{item.name}</Link>
                  <span style={{ color: '#666', fontSize: 12 }}>{item.category}</span>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #2a2a2a', borderRadius: 8, overflow: 'hidden' }}>
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ padding: '6px 10px', background: '#1a1a1a', color: '#f5f5f5' }}><FiMinus size={12} /></button>
                      <span style={{ padding: '6px 14px', fontWeight: 700 }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} disabled={item.quantity >= item.stock} style={{ padding: '6px 10px', background: '#1a1a1a', color: '#f5f5f5' }}><FiPlus size={12} /></button>
                    </div>
                    <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                    <button onClick={() => { removeFromCart(item._id); toast.info('Item removed'); }} style={{ background: 'none', color: '#ff4444' }}><FiTrash2 /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="card" style={{ padding: 24, position: 'sticky', top: 80 }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18, marginBottom: 20 }}>Order Summary</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                {[['Subtotal', `₹${cartTotal.toLocaleString()}`], ['Shipping', shipping === 0 ? 'FREE' : `₹${shipping}`], ['GST (18%)', `₹${tax.toLocaleString()}`]].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#888' }}>
                    <span>{k}</span><span style={{ color: v === 'FREE' ? '#00c851' : '#f5f5f5' }}>{v}</span>
                  </div>
                ))}
                <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>
                  <span>Total</span><span style={{ color: '#ff4500' }}>₹{total.toLocaleString()}</span>
                </div>
              </div>
              {cartTotal < 999 && <p style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>Add ₹{(999 - cartTotal).toLocaleString()} more for free shipping</p>}
              <button onClick={handleCheckout} className="btn btn-primary btn-block btn-lg">
                Proceed to Checkout <FiArrowRight />
              </button>
              <Link to="/products" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 13, color: '#666' }}>Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
      <Footer /></div>
  );
};

export default CartPage;

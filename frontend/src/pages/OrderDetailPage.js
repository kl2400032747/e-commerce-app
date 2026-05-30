import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../utils/api';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiCheck } from 'react-icons/fi';

const TRACK_STEPS = ['Placed', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
const statusColor = { Placed: 'info', Confirmed: 'info', Processing: 'warning', Shipped: 'warning', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'danger' };

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    API.get(`/orders/${id}`).then(res => { setOrder(res.data.order); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    setCancelling(true);
    try {
      const { data } = await API.put(`/orders/${id}/cancel`);
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (err) { toast.error(err.response?.data?.message || 'Cannot cancel'); }
    finally { setCancelling(false); }
  };

  if (loading) return <div><Navbar /><div className="loading-center"><div className="spinner" /></div></div>;
  if (!order) return <div><Navbar /><div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>Order not found</div></div>;

  const currentStep = TRACK_STEPS.indexOf(order.orderStatus);
  const isCancelled = order.orderStatus === 'Cancelled';

  return (
    <div><Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <Link to="/orders" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#888', fontSize: 14, marginBottom: 24 }}><FiArrowLeft /> My Orders</Link>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'Syne', fontSize: 26, fontWeight: 800 }}>Order {order.orderNumber}</h1>
            <p style={{ color: '#666', marginTop: 4, fontSize: 14 }}>Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className={`badge badge-${statusColor[order.orderStatus] || 'muted'}`} style={{ padding: '6px 14px', fontSize: 13 }}>{order.orderStatus}</span>
            {!isCancelled && !['Shipped', 'Out for Delivery', 'Delivered'].includes(order.orderStatus) && (
              <button onClick={handleCancel} className="btn btn-danger btn-sm" disabled={cancelling}>
                {cancelling ? 'Cancelling...' : 'Cancel Order'}
              </button>
            )}
          </div>
        </div>

        {/* Tracking */}
        {!isCancelled && (
          <div className="card" style={{ padding: 32, marginBottom: 24 }}>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, marginBottom: 28 }}>Order Tracking</h2>
            <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 20, left: '4%', right: '4%', height: 2, background: '#1a1a1a', zIndex: 0 }} />
              <div style={{ position: 'absolute', top: 20, left: '4%', width: `${Math.max(0, currentStep / (TRACK_STEPS.length - 1)) * 92}%`, height: 2, background: '#ff4500', zIndex: 1, transition: 'width 0.5s ease' }} />
              {TRACK_STEPS.map((step, i) => {
                const done = i <= currentStep;
                const active = i === currentStep;
                return (
                  <div key={step} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: done ? '#ff4500' : '#1a1a1a', border: `2px solid ${done ? '#ff4500' : '#2a2a2a'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s', boxShadow: active ? '0 0 0 4px rgba(255,69,0,0.2)' : 'none' }}>
                      {done ? <FiCheck size={16} color="white" /> : <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#333' }} />}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: active ? 700 : 400, color: done ? '#ff4500' : '#555', marginTop: 8, textAlign: 'center' }}>{step}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          {/* Items */}
          <div>
            <div className="card" style={{ padding: 24, marginBottom: 20 }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Items Ordered</h2>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, padding: '12px 0', borderBottom: i < order.items.length - 1 ? '1px solid #1a1a1a' : 'none' }}>
                  <img src={item.image} alt={item.name} style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover', background: '#1a1a1a', flex: '0 0 auto' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</p>
                    <p style={{ color: '#666', fontSize: 13 }}>Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                  </div>
                  <span style={{ fontWeight: 700 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Status History */}
            <div className="card" style={{ padding: 24 }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Status History</h2>
              {order.statusHistory?.map((h, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 8, height: 8, background: '#ff4500', borderRadius: '50%', marginTop: 6, flex: '0 0 auto' }} />
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{h.status}</span>
                    <span style={{ color: '#666', fontSize: 12, marginLeft: 8 }}>{new Date(h.timestamp).toLocaleString('en-IN')}</span>
                    {h.note && <p style={{ color: '#888', fontSize: 12, marginTop: 2 }}>{h.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="card" style={{ padding: 20, marginBottom: 16 }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Order Summary</h3>
              {[['Subtotal', `₹${order.itemsTotal?.toLocaleString()}`], ['Shipping', order.shippingCharge === 0 ? 'FREE' : `₹${order.shippingCharge}`], ['GST', `₹${order.tax?.toLocaleString()}`]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888', marginBottom: 8 }}>
                  <span>{k}</span><span style={{ color: v === 'FREE' ? '#00c851' : '#f5f5f5' }}>{v}</span>
                </div>
              ))}
              <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: 'Syne', fontWeight: 800 }}>
                <span>Total</span><span style={{ color: '#ff4500' }}>₹{order.totalAmount?.toLocaleString()}</span>
              </div>
            </div>

            <div className="card" style={{ padding: 20, marginBottom: 16 }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 15, marginBottom: 12 }}>Payment</h3>
              <p style={{ fontSize: 13, color: '#888', marginBottom: 4 }}>Method: <span style={{ color: '#f5f5f5' }}>{order.paymentMethod}</span></p>
              <p style={{ fontSize: 13, color: '#888' }}>Status: <span className={`badge badge-${order.paymentStatus === 'Paid' ? 'success' : 'warning'}`}>{order.paymentStatus}</span></p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 15, marginBottom: 12 }}>Delivery Address</h3>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: '#888' }}>
                <strong style={{ color: '#f5f5f5' }}>{order.shippingAddress?.name}</strong><br />
                {order.shippingAddress?.phone}<br />
                {order.shippingAddress?.street}<br />
                {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}<br />
                {order.shippingAddress?.country}
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer /></div>
  );
};

export default OrderDetailPage;

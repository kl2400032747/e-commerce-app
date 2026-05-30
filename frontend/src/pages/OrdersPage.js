import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../utils/api';
import { FiPackage, FiEye } from 'react-icons/fi';

const statusColor = { Placed: 'info', Confirmed: 'info', Processing: 'warning', Shipped: 'warning', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'danger', Returned: 'danger' };

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my').then(res => { setOrders(res.data.orders); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div><Navbar /><div className="loading-center"><div className="spinner" /></div></div>;

  return (
    <div><Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800, marginBottom: 28 }}>My Orders</h1>
        {orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}><FiPackage style={{ color: '#333' }} /></div>
            <h3 style={{ fontFamily: 'Syne', fontSize: 22, marginBottom: 8 }}>No orders yet</h3>
            <p style={{ color: '#666', marginBottom: 24 }}>Start shopping to see your orders here</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Payment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o._id}>
                    <td style={{ fontFamily: 'Syne', fontWeight: 700, color: '#ff4500', fontSize: 13 }}>{o.orderNumber}</td>
                    <td style={{ color: '#888', fontSize: 13 }}>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td style={{ fontSize: 13 }}>{o.items.length} item{o.items.length > 1 ? 's' : ''}</td>
                    <td style={{ fontWeight: 700 }}>₹{o.totalAmount.toLocaleString()}</td>
                    <td><span className={`badge badge-${o.paymentStatus === 'Paid' ? 'success' : 'muted'}`}>{o.paymentStatus}</span></td>
                    <td><span className={`badge badge-${statusColor[o.orderStatus] || 'muted'}`}>{o.orderStatus}</span></td>
                    <td><Link to={`/orders/${o._id}`} className="btn btn-secondary btn-sm"><FiEye size={12} /> View</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer /></div>
  );
};

export default OrdersPage;

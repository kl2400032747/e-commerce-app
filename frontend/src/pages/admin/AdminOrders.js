import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import { toast } from 'react-toastify';
import { FiEye, FiX, FiRefreshCw } from 'react-icons/fi';

const ORDER_STATUSES = ['Placed', 'Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled', 'Returned'];
const statusColor = { Placed: 'info', Confirmed: 'info', Processing: 'warning', Shipped: 'warning', 'Out for Delivery': 'warning', Delivered: 'success', Cancelled: 'danger', Returned: 'danger' };

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => { fetchOrders(); }, [filterStatus]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = filterStatus ? { status: filterStatus } : {};
      const { data } = await API.get('/orders/admin/all', { params });
      setOrders(data.orders);
    } catch (err) { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const handleUpdateStatus = async () => {
    if (!newStatus) return toast.error('Select a status');
    setUpdating(true);
    try {
      await API.put(`/orders/${selectedOrder._id}/status`, { status: newStatus, note: statusNote });
      toast.success('Order status updated!');
      setSelectedOrder(null);
      setNewStatus('');
      setStatusNote('');
      fetchOrders();
    } catch (err) { toast.error('Update failed'); }
    finally { setUpdating(false); }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders</h1>
          <p className="page-subtitle">{orders.length} orders{filterStatus ? ` — ${filterStatus}` : ''}</p>
        </div>
        <button onClick={fetchOrders} className="btn btn-secondary"><FiRefreshCw size={14} /> Refresh</button>
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['', ...ORDER_STATUSES].map(s => (
          <button key={s} onClick={() => setFilterStatus(s)}
            style={{ padding: '6px 14px', borderRadius: 8, border: `1px solid ${filterStatus === s ? '#ff4500' : '#2a2a2a'}`, background: filterStatus === s ? 'rgba(255,69,0,0.1)' : 'transparent', color: filterStatus === s ? '#ff4500' : '#888', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            {s || 'All'}
          </button>
        ))}
      </div>

      {loading ? <div className="loading-center"><div className="spinner" /></div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id}>
                  <td style={{ fontFamily: 'Syne', fontWeight: 700, color: '#ff4500', fontSize: 12 }}>{o.orderNumber}</td>
                  <td>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{o.user?.name}</p>
                      <p style={{ fontSize: 11, color: '#666' }}>{o.user?.email}</p>
                    </div>
                  </td>
                  <td style={{ color: '#888', fontSize: 12 }}>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td style={{ fontSize: 13 }}>{o.items.length} item{o.items.length > 1 ? 's' : ''}</td>
                  <td style={{ fontWeight: 700 }}>₹{o.totalAmount.toLocaleString()}</td>
                  <td>
                    <div>
                      <span className={`badge badge-${o.paymentStatus === 'Paid' ? 'success' : 'muted'}`}>{o.paymentStatus}</span>
                      <p style={{ fontSize: 11, color: '#555', marginTop: 2 }}>{o.paymentMethod}</p>
                    </div>
                  </td>
                  <td><span className={`badge badge-${statusColor[o.orderStatus] || 'muted'}`}>{o.orderStatus}</span></td>
                  <td>
                    <button onClick={() => { setSelectedOrder(o); setNewStatus(o.orderStatus); }} className="btn btn-secondary btn-sm">
                      <FiEye size={12} /> Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {orders.length === 0 && (
            <div style={{ textAlign: 'center', padding: 48, color: '#555' }}>No orders found</div>
          )}
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
          <div style={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: 16, width: '100%', maxWidth: 640, maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 28px', borderBottom: '1px solid #1a1a1a', position: 'sticky', top: 0, background: '#141414', zIndex: 1 }}>
              <div>
                <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 18 }}>Order Details</h2>
                <p style={{ color: '#ff4500', fontSize: 13, fontFamily: 'Syne', fontWeight: 700 }}>{selectedOrder.orderNumber}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#888', borderRadius: 8, padding: 8, cursor: 'pointer' }}><FiX /></button>
            </div>

            <div style={{ padding: 28 }}>
              {/* Customer Info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                <div style={{ background: '#1a1a1a', borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 11, color: '#666', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>Customer</p>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{selectedOrder.user?.name}</p>
                  <p style={{ color: '#888', fontSize: 12 }}>{selectedOrder.user?.email}</p>
                </div>
                <div style={{ background: '#1a1a1a', borderRadius: 10, padding: 16 }}>
                  <p style={{ fontSize: 11, color: '#666', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>Shipping Address</p>
                  <p style={{ fontSize: 12, color: '#ccc', lineHeight: 1.6 }}>
                    {selectedOrder.shippingAddress?.name}<br />
                    {selectedOrder.shippingAddress?.street}<br />
                    {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state}<br />
                    {selectedOrder.shippingAddress?.zip}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div style={{ marginBottom: 24 }}>
                <p style={{ fontSize: 12, color: '#666', fontWeight: 600, textTransform: 'uppercase', marginBottom: 12 }}>Items Ordered</p>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, padding: 12, background: '#1a1a1a', borderRadius: 8, alignItems: 'center' }}>
                    <img src={item.image} alt={item.name} style={{ width: 48, height: 48, borderRadius: 6, objectFit: 'cover', background: '#2a2a2a', flex: '0 0 auto' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</p>
                      <p style={{ fontSize: 12, color: '#666' }}>Qty: {item.quantity}</p>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>₹{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ background: '#1a1a1a', borderRadius: 8, padding: 14, marginTop: 8 }}>
                  {[['Subtotal', `₹${selectedOrder.itemsTotal?.toLocaleString()}`], ['Shipping', selectedOrder.shippingCharge === 0 ? 'FREE' : `₹${selectedOrder.shippingCharge}`], ['GST', `₹${selectedOrder.tax?.toLocaleString()}`]].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#888', marginBottom: 6 }}>
                      <span>{k}</span><span>{v}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: 8, display: 'flex', justifyContent: 'space-between', fontFamily: 'Syne', fontWeight: 800, fontSize: 16 }}>
                    <span>Total</span><span style={{ color: '#ff4500' }}>₹{selectedOrder.totalAmount?.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Update Status */}
              <div style={{ background: '#1a1a1a', borderRadius: 10, padding: 20 }}>
                <p style={{ fontSize: 12, color: '#666', fontWeight: 600, textTransform: 'uppercase', marginBottom: 14 }}>Update Order Status</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
                  {ORDER_STATUSES.map(s => (
                    <button key={s} onClick={() => setNewStatus(s)}
                      style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${newStatus === s ? '#ff4500' : '#2a2a2a'}`, background: newStatus === s ? 'rgba(255,69,0,0.1)' : 'transparent', color: newStatus === s ? '#ff4500' : '#888', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                      {s}
                    </button>
                  ))}
                </div>
                <input value={statusNote} onChange={e => setStatusNote(e.target.value)} placeholder="Optional note (e.g. Dispatched via BlueDart, AWB: 12345)" style={{ marginBottom: 12 }} />
                <button onClick={handleUpdateStatus} className="btn btn-primary" disabled={updating}>
                  {updating ? 'Updating...' : 'Update Status'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;

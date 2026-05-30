import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../utils/api';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { FiShoppingBag, FiUsers, FiPackage, FiDollarSign, FiAlertTriangle, FiEye } from 'react-icons/fi';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const STATUS_COLORS = { Placed: '#33b5e5', Confirmed: '#0d6efd', Processing: '#ffbb33', Shipped: '#ff8800', 'Out for Delivery': '#ff6600', Delivered: '#00c851', Cancelled: '#ff4444', Returned: '#cc0000' };

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/dashboard/stats').then(res => { setStats(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!stats) return <div style={{ color: '#ff4444' }}>Failed to load dashboard</div>;

  const { totalOrders, totalUsers, totalProducts, totalRevenue } = stats.stats;

  const statCards = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: <FiDollarSign size={24} />, color: '#ff4500', change: '+12.5%' },
    { label: 'Total Orders', value: totalOrders.toLocaleString(), icon: <FiShoppingBag size={24} />, color: '#33b5e5', change: '+8.2%' },
    { label: 'Total Users', value: totalUsers.toLocaleString(), icon: <FiUsers size={24} />, color: '#00c851', change: '+15.1%' },
    { label: 'Products', value: totalProducts.toLocaleString(), icon: <FiPackage size={24} />, color: '#ffbb33', change: '+3.4%' },
  ];

  const chartData = stats.monthlyRevenue.map(m => ({
    name: MONTHS[m._id.month - 1],
    Revenue: Math.round(m.revenue),
    Orders: m.orders,
  }));

  const pieData = stats.ordersByStatus.map(s => ({ name: s._id, value: s.count, color: STATUS_COLORS[s._id] || '#555' }));

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800 }}>Dashboard</h1>
        <p style={{ color: '#666', marginTop: 4, fontSize: 14 }}>Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid-4" style={{ marginBottom: 28 }}>
        {statCards.map((card, i) => (
          <div key={i} className="stat-card" style={{ '--card-color': card.color } }>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: '#666', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>{card.label}</p>
                <p style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800 }}>{card.value}</p>
                <p style={{ color: '#00c851', fontSize: 12, marginTop: 6 }}>{card.change} this month</p>
              </div>
              <div style={{ background: `rgba(${card.color === '#ff4500' ? '255,69,0' : card.color === '#33b5e5' ? '51,181,229' : card.color === '#00c851' ? '0,200,81' : '255,187,51'},0.12)`, color: card.color, padding: 12, borderRadius: 12 }}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, marginBottom: 28 }}>
        {/* Revenue Chart */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, marginBottom: 20 }}>Revenue Overview (Last 6 Months)</h3>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4500" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ff4500" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                <XAxis dataKey="name" stroke="#555" fontSize={12} />
                <YAxis stroke="#555" fontSize={12} />
                <Tooltip contentStyle={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="Revenue" stroke="#ff4500" strokeWidth={2} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>No data yet — place some orders!</div>
          )}
        </div>

        {/* Pie Chart */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, marginBottom: 20 }}>Orders by Status</h3>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: 8, fontSize: 12 }} />
                <Legend iconSize={10} iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>No orders yet</div>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent Orders */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16 }}>Recent Orders</h3>
            <Link to="/admin/orders" style={{ color: '#ff4500', fontSize: 13 }}>View All</Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p style={{ color: '#555', fontSize: 14 }}>No orders yet</p>
          ) : stats.recentOrders.map(o => (
            <div key={o._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #1a1a1a' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{o.orderNumber}</p>
                <p style={{ fontSize: 11, color: '#666' }}>{o.user?.name}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 13, fontWeight: 700 }}>₹{o.totalAmount.toLocaleString()}</p>
                <span className={`badge badge-${o.orderStatus === 'Delivered' ? 'success' : o.orderStatus === 'Cancelled' ? 'danger' : 'warning'}`} style={{ fontSize: 10 }}>{o.orderStatus}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Low Stock */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiAlertTriangle style={{ color: '#ffbb33' }} /> Low Stock Alert
            </h3>
            <Link to="/admin/products" style={{ color: '#ff4500', fontSize: 13 }}>Manage</Link>
          </div>
          {stats.lowStock.length === 0 ? (
            <p style={{ color: '#00c851', fontSize: 14 }}>✓ All products well stocked</p>
          ) : stats.lowStock.map(p => (
            <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #1a1a1a' }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</p>
                <p style={{ fontSize: 11, color: '#666' }}>{p.category}</p>
              </div>
              <span style={{ background: p.stock === 0 ? 'rgba(255,68,68,0.15)' : 'rgba(255,187,51,0.15)', color: p.stock === 0 ? '#ff4444' : '#ffbb33', borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 700 }}>
                {p.stock === 0 ? 'OUT' : `${p.stock} left`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

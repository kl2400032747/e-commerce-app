import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { FiStar, FiShoppingCart, FiArrowLeft, FiMinus, FiPlus, FiTruck } from 'react-icons/fi';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    API.get(`/products/${id}`).then(res => { setProduct(res.data.product); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success(`${qty}x ${product.name} added to cart!`);
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please login to review');
    setSubmitting(true);
    try {
      await API.post(`/products/${id}/reviews`, review);
      toast.success('Review added!');
      const res = await API.get(`/products/${id}`);
      setProduct(res.data.product);
      setReview({ rating: 5, comment: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Error adding review'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div><Navbar /><div className="loading-center"><div className="spinner" /></div></div>;
  if (!product) return <div><Navbar /><div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>Product not found</div></div>;

  const discount = product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div>
      <Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#888', fontSize: 14, marginBottom: 24 }}>
          <FiArrowLeft /> Back to Products
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          {/* Images */}
          <div>
            <div style={{ background: '#141414', borderRadius: 16, overflow: 'hidden', aspectRatio: '1', marginBottom: 12 }}>
              <img src={product.images?.[activeImg] || 'https://via.placeholder.com/500'} alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {product.images?.length > 1 && (
              <div style={{ display: 'flex', gap: 10 }}>
                {product.images.map((img, i) => (
                  <div key={i} onClick={() => setActiveImg(i)} style={{ width: 72, height: 72, borderRadius: 10, overflow: 'hidden', border: `2px solid ${i === activeImg ? '#ff4500' : '#2a2a2a'}`, cursor: 'pointer' }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <span style={{ color: '#ff4500', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{product.category}</span>
            <h1 style={{ fontFamily: 'Syne', fontSize: 28, fontWeight: 800, margin: '8px 0 16px', lineHeight: 1.2 }}>{product.name}</h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(s => <FiStar key={s} size={16} style={{ color: s <= Math.round(product.rating) ? '#ffd700' : '#333', fill: s <= Math.round(product.rating) ? '#ffd700' : 'none' }} />)}
              </div>
              <span style={{ color: '#888', fontSize: 14 }}>{product.rating?.toFixed(1)} ({product.numReviews} reviews)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
              <span style={{ fontFamily: 'Syne', fontSize: 36, fontWeight: 800 }}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span style={{ fontSize: 18, color: '#555', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
              )}
              {discount > 0 && <span style={{ background: 'rgba(255,69,0,0.15)', color: '#ff4500', borderRadius: 6, padding: '3px 10px', fontSize: 13, fontWeight: 700 }}>{discount}% OFF</span>}
            </div>

            <p style={{ color: '#888', lineHeight: 1.8, marginBottom: 24, fontSize: 15 }}>{product.description}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: product.stock > 0 ? '#00c851' : '#ff4444', fontWeight: 600 }}>
                {product.stock > 0 ? `✓ In Stock` : '✕ Out of Stock'}
              </span>
              {product.stock > 0 && product.stock < 10 && <span style={{ color: '#ffbb33' }}>• Only {product.stock} left</span>}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#888', fontSize: 13, marginBottom: 28 }}>
              <FiTruck size={14} /> Free delivery on orders over ₹999
            </div>

            {product.stock > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #2a2a2a', borderRadius: 10, overflow: 'hidden' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '10px 14px', background: '#1a1a1a', color: '#f5f5f5' }}><FiMinus /></button>
                  <span style={{ padding: '10px 20px', fontWeight: 700, fontFamily: 'Syne' }}>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ padding: '10px 14px', background: '#1a1a1a', color: '#f5f5f5' }}><FiPlus /></button>
                </div>
                <button onClick={handleAddToCart} className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                  <FiShoppingCart /> Add to Cart
                </button>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {product.tags?.map(t => <span key={t} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: 99, padding: '4px 12px', fontSize: 12, color: '#888' }}>#{t}</span>)}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div style={{ marginTop: 60, borderTop: '1px solid #1a1a1a', paddingTop: 40 }}>
          <h2 style={{ fontFamily: 'Syne', fontSize: 24, fontWeight: 800, marginBottom: 28 }}>Customer Reviews ({product.numReviews})</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            <div>
              {product.reviews?.length === 0 ? (
                <p style={{ color: '#555' }}>No reviews yet. Be the first!</p>
              ) : (
                product.reviews.map((r, i) => (
                  <div key={i} style={{ padding: '16px 0', borderBottom: '1px solid #1a1a1a' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 600 }}>{r.name}</span>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {[1,2,3,4,5].map(s => <FiStar key={s} size={12} style={{ color: s <= r.rating ? '#ffd700' : '#333', fill: s <= r.rating ? '#ffd700' : 'none' }} />)}
                      </div>
                    </div>
                    <p style={{ color: '#888', fontSize: 14 }}>{r.comment}</p>
                  </div>
                ))
              )}
            </div>
            {user && (
              <div>
                <h3 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: 16 }}>Write a Review</h3>
                <form onSubmit={handleReview}>
                  <div className="form-group">
                    <label className="form-label">Rating</label>
                    <select value={review.rating} onChange={e => setReview(r => ({ ...r, rating: Number(e.target.value) }))}>
                      {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Comment</label>
                    <textarea rows={4} value={review.comment} onChange={e => setReview(r => ({ ...r, comment: e.target.value }))} placeholder="Share your experience..." required />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;

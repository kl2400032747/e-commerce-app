import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FiStar, FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock === 0) return;
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const discount = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ transition: 'all 0.25s ease', cursor: 'pointer' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = '#ff4500'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = '#222'; }}>
        <div style={{ position: 'relative', aspectRatio: '1', overflow: 'hidden', background: '#1a1a1a' }}>
          <img src={product.images?.[0] || 'https://via.placeholder.com/300'} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          />
          {discount > 0 && (
            <span style={{ position: 'absolute', top: 10, left: 10, background: '#ff4500', color: 'white', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700 }}>
              -{discount}%
            </span>
          )}
          {product.stock === 0 && (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#ff4444', fontWeight: 700, fontSize: 14 }}>OUT OF STOCK</span>
            </div>
          )}
          {product.featured && (
            <span style={{ position: 'absolute', top: 10, right: 10, background: '#ffd700', color: '#000', borderRadius: 6, padding: '3px 8px', fontSize: 10, fontWeight: 700 }}>
              FEATURED
            </span>
          )}
        </div>
        <div style={{ padding: '16px' }}>
          <span style={{ color: '#ff4500', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{product.category}</span>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginTop: 4, marginBottom: 8, color: '#f5f5f5', lineHeight: 1.3, fontFamily: 'Syne',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
            <FiStar size={12} style={{ color: '#ffd700', fill: '#ffd700' }} />
            <span style={{ fontSize: 13, color: '#888' }}>{product.rating?.toFixed(1)} ({product.numReviews})</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#f5f5f5', fontFamily: 'Syne' }}>₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span style={{ fontSize: 12, color: '#555', textDecoration: 'line-through', marginLeft: 6 }}>₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <button onClick={handleAddToCart} disabled={product.stock === 0}
              style={{ background: product.stock === 0 ? '#333' : '#ff4500', color: 'white', border: 'none', borderRadius: 8, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, cursor: product.stock === 0 ? 'not-allowed' : 'pointer', transition: 'all 0.2s' }}>
              <FiShoppingCart size={14} />
              Add
            </button>
          </div>
          <div style={{ marginTop: 8, fontSize: 12, color: product.stock < 10 ? '#ff4444' : '#555' }}>
            {product.stock === 0 ? 'Out of stock' : product.stock < 10 ? `Only ${product.stock} left!` : `In stock`}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

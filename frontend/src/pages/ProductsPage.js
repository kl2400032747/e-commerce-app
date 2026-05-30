import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import API from '../utils/api';
import { FiFilter, FiX } from 'react-icons/fi';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Footwear', 'Accessories', 'Sports', 'Kitchen', 'Beauty', 'Books'];
const SORTS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState('newest');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [category, sort, page]);

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) { setSearch(s); }
    const c = searchParams.get('category');
    if (c) setCategory(c);
  }, [searchParams]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { category: category === 'All' ? '' : category, sort, page, limit: 12 };
      if (search) params.search = search;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      const { data } = await API.get('/products', { params });
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSearch = (e) => { e.preventDefault(); setPage(1); fetchProducts(); };
  const handleFilter = () => { setPage(1); fetchProducts(); };
  const clearFilters = () => { setCategory('All'); setSearch(''); setMinPrice(''); setMaxPrice(''); setSort('newest'); setPage(1); };

  return (
    <div>
      <Navbar />
      <div className="container" style={{ paddingTop: 32, paddingBottom: 60 }}>
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ fontFamily: 'Syne', fontSize: 32, fontWeight: 800 }}>
            {category !== 'All' ? category : search ? `Results for "${search}"` : 'All Products'}
          </h1>
          <p style={{ color: '#666', marginTop: 4 }}>{total} products found</p>
        </div>

        <div style={{ display: 'flex', gap: 28 }}>
          {/* Sidebar */}
          <div style={{ flex: '0 0 230px' }}>
            <div className="card" style={{ padding: 20, position: 'sticky', top: 80 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}><FiFilter size={14} /> Filters</span>
                <button onClick={clearFilters} style={{ background: 'none', color: '#ff4500', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><FiX size={12} /> Clear</button>
              </div>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>Search</p>
                <form onSubmit={handleSearch}>
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{ marginBottom: 8 }} />
                  <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>Search</button>
                </form>
              </div>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>Category</p>
                {CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => { setCategory(cat); setPage(1); }}
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 12px', borderRadius: 8, marginBottom: 2, background: category === cat ? 'rgba(255,69,0,0.1)' : 'none', color: category === cat ? '#ff4500' : '#888', fontSize: 13, fontWeight: category === cat ? 600 : 400, border: 'none', cursor: 'pointer' }}>
                    {cat}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>Price Range (₹)</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min" type="number" />
                  <input value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max" type="number" />
                </div>
                <button onClick={handleFilter} className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>Apply</button>
              </div>
            </div>
          </div>

          {/* Products */}
          <div style={{ flex: 1 }}>
            {/* Sort bar */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }} style={{ width: 'auto', minWidth: 160 }}>
                {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>

            {loading ? (
              <div className="loading-center"><div className="spinner" /></div>
            ) : products.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 80, color: '#555' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <h3 style={{ fontFamily: 'Syne', marginBottom: 8 }}>No products found</h3>
                <p>Try adjusting your filters</p>
              </div>
            ) : (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18 }}>
                  {products.map(p => <ProductCard key={p._id} product={p} />)}
                </div>
                {pages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40 }}>
                    {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                      <button key={p} onClick={() => setPage(p)}
                        style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid', borderColor: p === page ? '#ff4500' : '#2a2a2a', background: p === page ? '#ff4500' : 'transparent', color: p === page ? 'white' : '#888', fontWeight: 600, cursor: 'pointer' }}>
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductsPage;

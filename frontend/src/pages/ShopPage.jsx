import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiFilter, FiGrid, FiList } from 'react-icons/fi';
import ProductGrid from '../components/shop/ProductGrid';
import ProductFilters from '../components/shop/ProductFilters';
import ProductSort from '../components/shop/ProductSort';
import Pagination from '../components/shop/Pagination';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { productService } from '../services/productService';

const ShopPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false);

  // Get current filters from URL
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const category = searchParams.get('category');
  const material = searchParams.get('material');
  const gemstone = searchParams.get('gemstone');
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const sortBy = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search');

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [currentPage, category, material, gemstone, minPrice, maxPrice, sortBy, search]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const filters = {
        page: currentPage,
        category,
        material,
        gemstone,
        minPrice: minPrice ? parseInt(minPrice) : undefined,
        maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
        sortBy,
        keyword: search,
      };

      const result = await productService.filterProducts(filters);
      
      if (result.success) {
        setProducts(result.data.products || []);
        setTotalPages(result.data.pages || 1);
        setTotalProducts(result.data.total || 0);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    const params = new URLSearchParams(searchParams);
    
    // Update or remove filters
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    
    // Reset to page 1 when filters change
    params.set('page', '1');
    
    navigate(`/shop?${params.toString()}`);
    setShowFilters(false);
  };

  // Clear all filters
  const clearFilters = () => {
    navigate('/shop');
    setShowFilters(false);
  };

  // Handle page change
  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    navigate(`/shop?${params.toString()}`);
  };

  // Handle sort change
  const handleSortChange = (sortOption) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', sortOption);
    navigate(`/shop?${params.toString()}`);
  };

  return (
    <>
      <Helmet>
        <title>Shop Luxury Jewelry - Hara Jewels</title>
        <meta name="description" content="Browse our exclusive collection of luxury jewelry including rings, necklaces, earrings, and bracelets." />
      </Helmet>

      {/* Shop Header */}
      <div className="shop-header">
        <div className="container">
          <div className="shop-header-content">
            <div className="shop-header-text">
              <h1>Our Collection</h1>
              <p className="shop-subtitle">
                Discover timeless pieces crafted with passion and precision
              </p>
            </div>
            <div className="shop-stats">
              <span className="stat-item">
                <strong>{totalProducts}</strong> Products
              </span>
              <span className="stat-item">
                <strong>100%</strong> Authentic
              </span>
              <span className="stat-item">
                <strong>Lifetime</strong> Warranty
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="shop-container">
        <div className="container">
          {/* Mobile Filter Toggle */}
          <div className="mobile-filter-toggle">
            <button
              className="btn btn-secondary"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FiFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          <div className="shop-content">
            {/* Filters Sidebar */}
            <motion.aside
              className={`filters-sidebar ${showFilters ? 'show' : ''}`}
              initial={false}
              animate={{ x: showFilters ? 0 : -300 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <div className="sidebar-header">
                <h3>Filters</h3>
                <button className="clear-filters" onClick={clearFilters}>
                  Clear All
                </button>
              </div>
              <ProductFilters
                currentFilters={{
                  category,
                  material,
                  gemstone,
                  minPrice,
                  maxPrice,
                }}
                onFilterChange={handleFilterChange}
              />
            </motion.aside>

            {/* Main Content */}
            <main className="shop-main">
              {/* Toolbar */}
              <div className="shop-toolbar">
                <div className="toolbar-left">
                  <ProductSort currentSort={sortBy} onSortChange={handleSortChange} />
                </div>
                <div className="toolbar-right">
                  <div className="view-toggle">
                    <button
                      className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      title="Grid View"
                    >
                      <FiGrid />
                    </button>
                    <button
                      className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      title="List View"
                    >
                      <FiList />
                    </button>
                  </div>
                  <div className="results-count">
                    Showing {products.length} of {totalProducts} products
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              <div className="active-filters">
                {category && (
                  <span className="active-filter">
                    Category: {category}
                    <button onClick={() => handleFilterChange({ category: null })}>×</button>
                  </span>
                )}
                {material && (
                  <span className="active-filter">
                    Material: {material}
                    <button onClick={() => handleFilterChange({ material: null })}>×</button>
                  </span>
                )}
                {gemstone && (
                  <span className="active-filter">
                    Gemstone: {gemstone}
                    <button onClick={() => handleFilterChange({ gemstone: null })}>×</button>
                  </span>
                )}
                {(minPrice || maxPrice) && (
                  <span className="active-filter">
                    Price: ₹{minPrice || 0} - ₹{maxPrice || '∞'}
                    <button onClick={() => handleFilterChange({ minPrice: null, maxPrice: null })}>×</button>
                  </span>
                )}
                {search && (
                  <span className="active-filter">
                    Search: "{search}"
                    <button onClick={() => handleFilterChange({ search: null })}>×</button>
                  </span>
                )}
              </div>

              {/* Products */}
              {loading ? (
                <div className="loading-container">
                  <LoadingSpinner />
                  <p>Loading luxury pieces...</p>
                </div>
              ) : error ? (
                <div className="error-container">
                  <div className="error-message">
                    <h3>Unable to load products</h3>
                    <p>{error}</p>
                    <button className="btn btn-primary" onClick={fetchProducts}>
                      Try Again
                    </button>
                  </div>
                </div>
              ) : products.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">💎</div>
                  <h3>No products found</h3>
                  <p>Try adjusting your filters or search term</p>
                  <button className="btn btn-primary" onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  <ProductGrid products={products} viewMode={viewMode} />
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </main>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .shop-header {
          background: linear-gradient(135deg, #0d1443 0%, #1a237e 100%);
          color: white;
          padding: 4rem 0;
          margin-bottom: 2rem;
        }

        .shop-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
        }

        .shop-header-text h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3rem;
          margin: 0 0 0.5rem 0;
          color: white;
        }

        .shop-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          opacity: 0.9;
          margin: 0;
        }

        .shop-stats {
          display: flex;
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
          font-family: 'Montserrat', sans-serif;
        }

        .stat-item strong {
          display: block;
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }

        .shop-container {
          padding-bottom: 4rem;
        }

        /* Mobile Filter Toggle */
        .mobile-filter-toggle {
          display: none;
          margin-bottom: 1rem;
        }

        .shop-content {
          display: flex;
          gap: 2rem;
          position: relative;
        }

        /* Filters Sidebar */
        .filters-sidebar {
          width: 280px;
          flex-shrink: 0;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
          padding: 1.5rem;
          height: fit-content;
          position: sticky;
          top: 90px;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .sidebar-header h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          margin: 0;
          color: #1a237e;
        }

        .clear-filters {
          background: none;
          border: none;
          color: #666;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          text-decoration: underline;
          transition: color 0.3s ease;
        }

        .clear-filters:hover {
          color: #1a237e;
        }

        /* Shop Main */
        .shop-main {
          flex: 1;
        }

        /* Toolbar */
        .shop-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .toolbar-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .view-toggle {
          display: flex;
          gap: 0.5rem;
        }

        .view-btn {
          background: none;
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: #666;
          padding: 0.5rem;
          cursor: pointer;
          font-size: 1.2rem;
          transition: all 0.3s ease;
        }

        .view-btn.active {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
        }

        .view-btn:hover:not(.active) {
          border-color: #1a237e;
          color: #1a237e;
        }

        .results-count {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
        }

        /* Active Filters */
        .active-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .active-filter {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(26, 35, 126, 0.1);
          color: #1a237e;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
        }

        .active-filter button {
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          font-size: 1.2rem;
          line-height: 1;
          padding: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .active-filter button:hover {
          color: #1a237e;
        }

        /* Loading, Error, Empty States */
        .loading-container,
        .error-container,
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
          text-align: center;
        }

        .loading-container p {
          margin-top: 1rem;
          font-family: 'Montserrat', sans-serif;
          color: #666;
        }

        .error-message {
          max-width: 400px;
        }

        .error-message h3 {
          color: #b00020;
          margin-bottom: 0.5rem;
        }

        .error-message p {
          color: #666;
          margin-bottom: 1.5rem;
        }

        .empty-state {
          padding: 2rem;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state h3 {
          color: #1a237e;
          margin-bottom: 0.5rem;
        }

        .empty-state p {
          color: #666;
          margin-bottom: 1.5rem;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .shop-header-content {
            flex-direction: column;
            text-align: center;
          }

          .shop-stats {
            width: 100%;
            justify-content: center;
          }

          .filters-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1000;
            overflow-y: auto;
            transform: translateX(-100%);
            width: 300px;
            background: white;
            box-shadow: 5px 0 30px rgba(0, 0, 0, 0.1);
          }

          .filters-sidebar.show {
            transform: translateX(0);
          }

          .mobile-filter-toggle {
            display: block;
          }
        }

        @media (max-width: 768px) {
          .shop-header {
            padding: 3rem 0;
          }

          .shop-header-text h1 {
            font-size: 2.5rem;
          }

          .shop-toolbar {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .toolbar-right {
            width: 100%;
            justify-content: space-between;
          }

          .shop-stats {
            flex-direction: column;
            gap: 1rem;
          }
        }

        @media (max-width: 480px) {
          .shop-header-text h1 {
            font-size: 2rem;
          }

          .shop-subtitle {
            font-size: 1rem;
          }

          .stat-item strong {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </>
  );
};

export default ShopPage;
import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, viewMode = 'grid' }) => {
  if (viewMode === 'grid') {
    return (
      <motion.div 
        className="product-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product._id || product.slug || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="grid-item"
          >
            <ProductCard product={product} viewMode="grid" />
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // List view
  return (
    <motion.div 
      className="product-list"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {products.map((product, index) => (
        <motion.div
          key={product._id || product.slug || index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="list-item"
        >
          <ProductCard product={product} viewMode="list" />
        </motion.div>
      ))}
    </motion.div>
  );
};

// Styles
const styles = `
  .product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
  }

  .product-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 3rem;
  }

  .grid-item {
    position: relative;
  }

  .list-item {
    position: relative;
  }

  /* Empty state */
  .empty-grid {
    text-align: center;
    padding: 4rem 2rem;
    background: #f8f9fa;
    border-radius: 8px;
  }

  .empty-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.3;
  }

  .empty-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    color: #1a237e;
    margin-bottom: 0.5rem;
  }

  .empty-subtitle {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    color: #666;
    margin-bottom: 1.5rem;
  }

  /* Loading skeleton */
  .grid-skeleton {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }

  .skeleton-card {
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.05);
    border-radius: 8px;
    overflow: hidden;
  }

  .skeleton-image {
    width: 100%;
    height: 250px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
  }

  .skeleton-content {
    padding: 1.5rem;
  }

  .skeleton-line {
    height: 12px;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
    margin-bottom: 10px;
    border-radius: 4px;
  }

  .skeleton-line.short {
    width: 60%;
  }

  .skeleton-line.medium {
    width: 80%;
  }

  .skeleton-line.long {
    width: 100%;
  }

  @keyframes loading {
    0% {
      background-position: 200% 0;
    }
    100% {
      background-position: -200% 0;
    }
  }

  /* Responsive Design */
  @media (max-width: 1200px) {
    .product-grid {
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
  }

  @media (max-width: 768px) {
    .product-grid {
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1rem;
    }
  }

  @media (max-width: 480px) {
    .product-grid {
      grid-template-columns: 1fr;
    }
  }
`;

// Loading Skeleton Component
export const ProductGridSkeleton = ({ count = 8, viewMode = 'grid' }) => {
  if (viewMode === 'grid') {
    return (
      <div className="grid-skeleton">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-image"></div>
            <div className="skeleton-content">
              <div className="skeleton-line short"></div>
              <div className="skeleton-line medium"></div>
              <div className="skeleton-line long"></div>
              <div className="skeleton-line short"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // List view skeleton
  return (
    <div className="product-list">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-card">
          <div style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem' }}>
            <div className="skeleton-image" style={{ width: '150px', height: '150px' }}></div>
            <div style={{ flex: 1 }}>
              <div className="skeleton-line short" style={{ marginBottom: '10px' }}></div>
              <div className="skeleton-line long" style={{ marginBottom: '10px' }}></div>
              <div className="skeleton-line medium" style={{ marginBottom: '10px' }}></div>
              <div className="skeleton-line short" style={{ marginBottom: '20px' }}></div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="skeleton-line" style={{ width: '100px', height: '40px' }}></div>
                <div className="skeleton-line" style={{ width: '120px', height: '40px' }}></div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Empty State Component
export const ProductGridEmpty = ({ message = "No products found", subtitle = "Try adjusting your filters" }) => {
  return (
    <div className="empty-grid">
      <div className="empty-icon">💎</div>
      <h3 className="empty-title">{message}</h3>
      <p className="empty-subtitle">{subtitle}</p>
    </div>
  );
};

// Add styles to document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default ProductGrid;
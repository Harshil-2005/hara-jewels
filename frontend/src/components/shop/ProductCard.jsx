import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiEye, FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';

const ProductCard = ({ product, viewMode = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItemToCart } = useCart();
  const { isAuthenticated } = useAuth();

  // Calculate sale price
  const salePrice = product.discount > 0 
    ? product.price * (1 - product.discount / 100)
    : product.price;

  // Format price
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Handle add to cart
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (product.stock <= 0) {
      toast.error('This product is out of stock');
      return;
    }

    addItemToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      salePrice: salePrice,
      discount: product.discount,
      featuredImage: product.featuredImage,
      slug: product.slug,
      stock: product.stock,
    });
  };

  // Handle wishlist toggle
  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist');
      return;
    }

    setIsWishlisted(!isWishlisted);
    toast.success(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      {
        icon: isWishlisted ? '💔' : '❤️',
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '1px solid #d4af37',
        },
      }
    );
  };

  // Quick view handler
  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick view modal would open here
    toast.success('Quick view coming soon!', {
      icon: '👁️',
      style: {
        background: '#1a237e',
        color: '#fff',
      },
    });
  };

  // Grid view card
  if (viewMode === 'grid') {
    return (
      <motion.div
        className="product-card-grid"
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link to={`/product/${product._id || product.slug}`} className="product-link">
          {/* Product Image */}
          <div className="product-image-container">
            <img
              src={product.featuredImage || '/images/placeholder.jpg'}
              alt={product.name}
              className="product-image"
              loading="lazy"
            />
            
            {/* Badges */}
            <div className="product-badges">
              {product.newArrival && (
                <span className="badge badge-new">New</span>
              )}
              {product.bestSeller && (
                <span className="badge badge-best">Best Seller</span>
              )}
              {product.featured && (
                <span className="badge badge-featured">Featured</span>
              )}
              {product.discount > 0 && (
                <span className="badge badge-sale">{product.discount}% OFF</span>
              )}
            </div>

            {/* Quick Actions */}
            <div className={`quick-actions ${isHovered ? 'visible' : ''}`}>
              <button className="quick-action-btn" onClick={handleQuickView}>
                <FiEye />
              </button>
              <button 
                className={`quick-action-btn ${isWishlisted ? 'active' : ''}`}
                onClick={handleWishlistToggle}
              >
                <FiHeart />
              </button>
              <button 
                className="quick-action-btn cart-btn"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
              >
                <FiShoppingCart />
              </button>
            </div>

            {/* Stock Status */}
            {product.stock <= 0 && (
              <div className="out-of-stock">
                Out of Stock
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="product-info">
            <div className="product-meta">
              <span className="product-category">{product.category}</span>
              <span className="product-material">{product.material}</span>
            </div>
            <h3 className="product-name">{product.name}</h3>
            
            <div className="product-rating">
              <div className="stars">
                {'★'.repeat(Math.floor(product.rating || 0))}
                {'☆'.repeat(5 - Math.floor(product.rating || 0))}
              </div>
              <span className="rating-count">({product.numberOfReviews || 0})</span>
            </div>

            <div className="product-pricing">
              {product.discount > 0 ? (
                <>
                  <span className="original-price">{formatPrice(product.price)}</span>
                  <span className="sale-price">{formatPrice(salePrice)}</span>
                </>
              ) : (
                <span className="price">{formatPrice(product.price)}</span>
              )}
            </div>

            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </Link>
      </motion.div>
    );
  }

  // List view card
  return (
    <motion.div
      className="product-card-list"
      whileHover={{ backgroundColor: 'rgba(26, 35, 126, 0.02)' }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/product/${product._id || product.slug}`} className="product-link-list">
        <div className="list-content">
          {/* Image */}
          <div className="list-image-container">
            <img
              src={product.featuredImage || '/images/placeholder.jpg'}
              alt={product.name}
              className="list-image"
              loading="lazy"
            />
            {product.discount > 0 && (
              <span className="list-badge">{product.discount}% OFF</span>
            )}
          </div>

          {/* Info */}
          <div className="list-info">
            <div className="list-header">
              <div>
                <div className="list-meta">
                  <span className="list-category">{product.category}</span>
                  <span className="list-material">{product.material}</span>
                  {product.gemstone !== 'none' && (
                    <span className="list-gemstone">{product.gemstone}</span>
                  )}
                </div>
                <h3 className="list-name">{product.name}</h3>
                <p className="list-description">
                  {product.description.length > 150
                    ? product.description.substring(0, 150) + '...'
                    : product.description}
                </p>
              </div>

              <div className="list-pricing">
                {product.discount > 0 ? (
                  <>
                    <span className="list-original-price">{formatPrice(product.price)}</span>
                    <span className="list-sale-price">{formatPrice(salePrice)}</span>
                  </>
                ) : (
                  <span className="list-price">{formatPrice(product.price)}</span>
                )}
              </div>
            </div>

            <div className="list-footer">
              <div className="list-rating">
                <div className="stars">
                  {'★'.repeat(Math.floor(product.rating || 0))}
                  {'☆'.repeat(5 - Math.floor(product.rating || 0))}
                </div>
                <span>({product.numberOfReviews || 0} reviews)</span>
              </div>

              <div className="list-actions">
                <button 
                  className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                  onClick={handleWishlistToggle}
                >
                  <FiHeart /> {isWishlisted ? 'Wishlisted' : 'Wishlist'}
                </button>
                <button 
                  className="list-cart-btn"
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                >
                  <FiShoppingCart /> {product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// Styles
const styles = `
  .product-card-grid,
  .product-card-list {
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
    overflow: hidden;
  }

  .product-card-grid:hover {
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  }

  .product-link {
    text-decoration: none;
    color: inherit;
    display: block;
  }

  /* Grid View Styles */
  .product-image-container {
    position: relative;
    overflow: hidden;
    aspect-ratio: 1;
    background: #f8f9fa;
  }

  .product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  .product-card-grid:hover .product-image {
    transform: scale(1.05);
  }

  .product-badges {
    position: absolute;
    top: 15px;
    left: 15px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    z-index: 2;
  }

  .badge {
    padding: 4px 10px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    border-radius: 0;
  }

  .badge-new {
    background: #d4af37;
    color: #0d1443;
  }

  .badge-best {
    background: #1a237e;
    color: white;
  }

  .badge-featured {
    background: linear-gradient(45deg, #1a237e, #3949ab);
    color: white;
  }

  .badge-sale {
    background: #b00020;
    color: white;
  }

  .quick-actions {
    position: absolute;
    top: 15px;
    right: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    opacity: 0;
    transform: translateX(20px);
    transition: all 0.3s ease;
    z-index: 2;
  }

  .quick-actions.visible {
    opacity: 1;
    transform: translateX(0);
  }

  .quick-action-btn {
    width: 40px;
    height: 40px;
    background: white;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #333;
    font-size: 1.1rem;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .quick-action-btn:hover {
    background: #1a237e;
    color: white;
    border-color: #1a237e;
    transform: scale(1.1);
  }

  .quick-action-btn.active {
    background: #1a237e;
    color: white;
    border-color: #1a237e;
  }

  .quick-action-btn.cart-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .out-of-stock {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.7);
    color: white;
    text-align: center;
    padding: 10px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .product-info {
    padding: 1.5rem;
  }

  .product-meta {
    display: flex;
    gap: 10px;
    margin-bottom: 0.5rem;
  }

  .product-category,
  .product-material {
    font-family: 'Montserrat', sans-serif;
    font-size: 0.8rem;
    color: #666;
    text-transform: capitalize;
  }

  .product-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.2rem;
    margin: 0 0 0.5rem 0;
    color: #1a237e;
    line-height: 1.3;
    height: 3rem;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .product-rating {
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 0.5rem;
  }

  .stars {
    color: #d4af37;
    font-size: 0.9rem;
  }

  .rating-count {
    font-family: 'Montserrat', sans-serif;
    font-size: 0.8rem;
    color: #666;
  }

  .product-pricing {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1rem;
  }

  .original-price {
    font-family: 'Montserrat', sans-serif;
    font-size: 0.9rem;
    color: #999;
    text-decoration: line-through;
  }

  .sale-price,
  .price {
    font-family: 'Montserrat', sans-serif;
    font-size: 1.2rem;
    font-weight: 600;
    color: #1a237e;
  }

  .add-to-cart-btn {
    width: 100%;
    padding: 0.8rem;
    background: #1a237e;
    color: white;
    border: 2px solid #1a237e;
    font-family: 'Montserrat', sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .add-to-cart-btn:hover:not(:disabled) {
    background: transparent;
    color: #1a237e;
  }

  .add-to-cart-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* List View Styles */
  .product-card-list {
    margin-bottom: 1rem;
  }

  .product-link-list {
    text-decoration: none;
    color: inherit;
    display: block;
    padding: 1.5rem;
  }

  .list-content {
    display: flex;
    gap: 2rem;
  }

  .list-image-container {
    width: 150px;
    height: 150px;
    flex-shrink: 0;
    position: relative;
    background: #f8f9fa;
  }

  .list-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .list-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #b00020;
    color: white;
    padding: 3px 8px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .list-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .list-header {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 1rem;
  }

  .list-meta {
    display: flex;
    gap: 10px;
    margin-bottom: 0.5rem;
    flex-wrap: wrap;
  }

  .list-category,
  .list-material,
  .list-gemstone {
    font-family: 'Montserrat', sans-serif;
    font-size: 0.8rem;
    color: #666;
    text-transform: capitalize;
    background: rgba(0, 0, 0, 0.05);
    padding: 2px 8px;
    border-radius: 3px;
  }

  .list-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    margin: 0 0 0.5rem 0;
    color: #1a237e;
  }

  .list-description {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.1rem;
    color: #666;
    line-height: 1.5;
    margin: 0;
  }

  .list-pricing {
    text-align: right;
    flex-shrink: 0;
  }

  .list-original-price {
    display: block;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.9rem;
    color: #999;
    text-decoration: line-through;
    margin-bottom: 0.25rem;
  }

  .list-sale-price,
  .list-price {
    font-family: 'Montserrat', sans-serif;
    font-size: 1.5rem;
    font-weight: 600;
    color: #1a237e;
  }

  .list-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
  }

  .list-rating {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: 'Montserrat', sans-serif;
    font-size: 0.9rem;
    color: #666;
  }

  .list-actions {
    display: flex;
    gap: 1rem;
  }

  .wishlist-btn,
  .list-cart-btn {
    padding: 0.5rem 1.5rem;
    font-family: 'Montserrat', sans-serif;
    font-weight: 600;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .wishlist-btn {
    background: transparent;
    color: #1a237e;
    border: 2px solid #1a237e;
  }

  .wishlist-btn:hover,
  .wishlist-btn.active {
    background: #1a237e;
    color: white;
  }

  .list-cart-btn {
    background: #1a237e;
    color: white;
    border: 2px solid #1a237e;
  }

  .list-cart-btn:hover:not(:disabled) {
    background: transparent;
    color: #1a237e;
  }

  .list-cart-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .list-content {
      flex-direction: column;
      gap: 1rem;
    }

    .list-image-container {
      width: 100%;
      height: 200px;
    }

    .list-header {
      flex-direction: column;
      gap: 1rem;
    }

    .list-pricing {
      text-align: left;
    }

    .list-footer {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    .list-actions {
      width: 100%;
      flex-direction: column;
    }

    .wishlist-btn,
    .list-cart-btn {
      width: 100%;
      justify-content: center;
    }

    .quick-actions {
      opacity: 1;
      transform: translateX(0);
      flex-direction: row;
      top: auto;
      bottom: 15px;
      right: 15px;
      left: 15px;
      justify-content: center;
      gap: 15px;
    }

    .quick-action-btn {
      width: 45px;
      height: 45px;
    }
  }
`;

// Add styles to document
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default ProductCard;
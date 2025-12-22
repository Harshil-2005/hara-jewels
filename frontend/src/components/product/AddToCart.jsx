import React, { useState } from 'react';
import { FiShoppingCart, FiPackage, FiCreditCard } from 'react-icons/fi';
import { motion } from 'framer-motion';

const AddToCart = ({ quantity, onQuantityChange, stock, onAddToCart, onBuyNow }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isBuying, setIsBuying] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      await onAddToCart();
    } finally {
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  const handleBuyNow = async () => {
    setIsBuying(true);
    try {
      await onBuyNow();
    } finally {
      setTimeout(() => setIsBuying(false), 500);
    }
  };

  const incrementQuantity = () => {
    if (quantity < stock) {
      onQuantityChange(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleQuantityInput = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1 && value <= stock) {
      onQuantityChange(value);
    }
  };

  return (
    <div className="add-to-cart">
      {/* Quantity Selector */}
      <div className="quantity-selector">
        <div className="quantity-header">
          <span className="quantity-label">Quantity</span>
          <span className="stock-info">
            {stock > 0 ? (
              <span className="in-stock">{stock} available</span>
            ) : (
              <span className="out-of-stock">Out of stock</span>
            )}
          </span>
        </div>
        
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={decrementQuantity}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            −
          </button>
          
          <input
            type="number"
            value={quantity}
            onChange={handleQuantityInput}
            min="1"
            max={stock}
            className="quantity-input"
            aria-label="Quantity"
          />
          
          <button
            className="quantity-btn"
            onClick={incrementQuantity}
            disabled={quantity >= stock}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <motion.button
          className={`add-to-cart-btn ${isAdding ? 'adding' : ''}`}
          onClick={handleAddToCart}
          disabled={stock <= 0 || isAdding}
          whileHover={{ scale: stock > 0 ? 1.02 : 1 }}
          whileTap={{ scale: stock > 0 ? 0.98 : 1 }}
          aria-label="Add to cart"
        >
          <FiShoppingCart className="btn-icon" />
          <span className="btn-text">
            {isAdding ? 'Adding...' : stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </span>
          {isAdding && <div className="loading-dots"></div>}
        </motion.button>

        <motion.button
          className={`buy-now-btn ${isBuying ? 'buying' : ''}`}
          onClick={handleBuyNow}
          disabled={stock <= 0 || isBuying}
          whileHover={{ scale: stock > 0 ? 1.02 : 1 }}
          whileTap={{ scale: stock > 0 ? 0.98 : 1 }}
          aria-label="Buy now"
        >
          <FiCreditCard className="btn-icon" />
          <span className="btn-text">
            {isBuying ? 'Processing...' : 'Buy Now'}
          </span>
          {isBuying && <div className="loading-dots"></div>}
        </motion.button>
      </div>

      {/* Delivery Info */}
      <div className="delivery-info">
        <div className="delivery-item">
          <FiPackage className="delivery-icon" />
          <div>
            <span className="delivery-title">Free Shipping</span>
            <span className="delivery-desc">On orders above ₹10,000</span>
          </div>
        </div>
        <div className="delivery-estimate">
          <span className="estimate-label">Estimated Delivery:</span>
          <span className="estimate-value">3-7 business days</span>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .add-to-cart {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        /* Quantity Selector */
        .quantity-selector {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .quantity-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .quantity-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: #1a237e;
        }

        .stock-info {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
        }

        .in-stock {
          color: #2e7d32;
          background: rgba(46, 125, 50, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
        }

        .out-of-stock {
          color: #b00020;
          background: rgba(176, 0, 32, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .quantity-btn {
          width: 45px;
          height: 45px;
          background: white;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-size: 1.5rem;
          color: #333;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .quantity-btn:hover:not(:disabled) {
          border-color: #1a237e;
          color: #1a237e;
        }

        .quantity-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .quantity-input {
          flex: 1;
          height: 45px;
          text-align: center;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a237e;
          background: white;
          transition: border-color 0.3s ease;
        }

        .quantity-input:focus {
          outline: none;
          border-color: #1a237e;
        }

        .quantity-input::-webkit-inner-spin-button,
        .quantity-input::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          gap: 1rem;
        }

        .add-to-cart-btn,
        .buy-now-btn {
          flex: 1;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .add-to-cart-btn {
          background: #1a237e;
          color: white;
        }

        .add-to-cart-btn:hover:not(:disabled) {
          background: #0d1443;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(26, 35, 126, 0.2);
        }

        .buy-now-btn {
          background: #d4af37;
          color: #0d1443;
        }

        .buy-now-btn:hover:not(:disabled) {
          background: #c19b2e;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.2);
        }

        .add-to-cart-btn:disabled,
        .buy-now-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none !important;
        }

        .btn-icon {
          font-size: 1.2rem;
        }

        .btn-text {
          position: relative;
          z-index: 1;
        }

        .loading-dots {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: inherit;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
        }

        .loading-dots::after {
          content: '';
          width: 4px;
          height: 4px;
          background: currentColor;
          border-radius: 50%;
          animation: loading 1.4s infinite;
        }

        .loading-dots::before {
          content: '';
          width: 4px;
          height: 4px;
          background: currentColor;
          border-radius: 50%;
          animation: loading 1.4s infinite 0.2s;
          margin-right: 0.25rem;
        }

        @keyframes loading {
          0%, 60%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          30% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Delivery Info */
        .delivery-info {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .delivery-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .delivery-icon {
          font-size: 1.5rem;
          color: #1a237e;
          flex-shrink: 0;
        }

        .delivery-title {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a237e;
          margin-bottom: 0.25rem;
        }

        .delivery-desc {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
        }

        .delivery-estimate {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .estimate-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
        }

        .estimate-value {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #1a237e;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .action-buttons {
            flex-direction: column;
          }

          .add-to-cart-btn,
          .buy-now-btn {
            height: 50px;
          }

          .quantity-selector,
          .delivery-info {
            padding: 1rem;
          }
        }

        @media (max-width: 480px) {
          .quantity-btn {
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }

          .quantity-input {
            height: 40px;
            font-size: 1rem;
          }

          .add-to-cart-btn,
          .buy-now-btn {
            height: 48px;
            font-size: 0.95rem;
          }

          .delivery-item {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
          }

          .delivery-estimate {
            flex-direction: column;
            gap: 0.5rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default AddToCart;
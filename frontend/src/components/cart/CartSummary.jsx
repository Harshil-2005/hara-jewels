import React from 'react';
import { FiInfo } from 'react-icons/fi';
import { motion } from 'framer-motion';

const CartSummary = ({ cartTotal, shippingCost, taxAmount, grandTotal, itemCount }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const calculateSavings = () => {
    // For now, return a fixed savings amount
    // In a real app, this would calculate actual discounts
    return cartTotal * 0.1; // 10% of cart total as example savings
  };

  const savings = calculateSavings();
  const finalCartTotal = cartTotal - savings;

  return (
    <motion.div 
      className="cart-summary"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="summary-header">
        <h2 className="summary-title">Order Summary</h2>
        <div className="item-count">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </div>
      </div>

      <div className="summary-content">
        {/* Price Breakdown */}
        <div className="price-breakdown">
          <div className="breakdown-row">
            <span className="breakdown-label">Subtotal</span>
            <span className="breakdown-value">{formatPrice(cartTotal)}</span>
          </div>
          
          {savings > 0 && (
            <div className="breakdown-row discount">
              <span className="breakdown-label">
                Discounts & Savings
                <button className="info-btn" aria-label="Savings information">
                  <FiInfo />
                </button>
              </span>
              <span className="breakdown-value negative">
                -{formatPrice(savings)}
              </span>
            </div>
          )}

          <div className="breakdown-row">
            <span className="breakdown-label">
              Shipping
              <button className="info-btn" aria-label="Shipping information">
                <FiInfo />
              </button>
            </span>
            <span className={`breakdown-value ${shippingCost === 0 ? 'free' : ''}`}>
              {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
            </span>
          </div>

          <div className="breakdown-row">
            <span className="breakdown-label">
              Tax (GST)
              <button className="info-btn" aria-label="Tax information">
                <FiInfo />
              </button>
            </span>
            <span className="breakdown-value">{formatPrice(taxAmount)}</span>
          </div>
        </div>

        {/* Total */}
        <div className="total-section">
          <div className="total-row">
            <span className="total-label">Total</span>
            <span className="total-value">{formatPrice(grandTotal)}</span>
          </div>
          <div className="total-note">
            Including all taxes and shipping
          </div>
        </div>

        {/* Free Shipping Progress */}
        {shippingCost > 0 && (
          <div className="free-shipping-progress">
            <div className="progress-header">
              <span className="progress-title">Free Shipping</span>
              <span className="progress-amount">
                Add {formatPrice(10000 - finalCartTotal)} more for FREE shipping
              </span>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min((finalCartTotal / 10000) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="progress-labels">
              <span>₹0</span>
              <span>₹10,000</span>
            </div>
          </div>
        )}

        {/* Savings Message */}
        {savings > 0 && (
          <div className="savings-message">
            <div className="savings-icon">💰</div>
            <div className="savings-content">
              <strong>You're saving {formatPrice(savings)}</strong>
              <span>on this order</span>
            </div>
          </div>
        )}
      </div>

      {/* Styles */}
      <style jsx>{`
        .cart-summary {
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .summary-header {
          background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%);
          color: white;
          padding: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .summary-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          margin: 0;
          color: white;
        }

        .item-count {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          background: rgba(255, 255, 255, 0.2);
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
        }

        .summary-content {
          padding: 1.5rem;
        }

        /* Price Breakdown */
        .price-breakdown {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .breakdown-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .breakdown-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #666;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .breakdown-value {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #333;
          font-weight: 500;
        }

        .breakdown-value.free {
          color: #2e7d32;
          font-weight: 600;
        }

        .breakdown-value.negative {
          color: #2e7d32;
          font-weight: 600;
        }

        .breakdown-row.discount .breakdown-label {
          color: #2e7d32;
          font-weight: 500;
        }

        .info-btn {
          background: none;
          border: none;
          color: inherit;
          font-size: 0.9rem;
          cursor: help;
          padding: 0;
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        .info-btn:hover {
          opacity: 1;
        }

        /* Total Section */
        .total-section {
          margin-bottom: 1.5rem;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .total-label {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          color: #1a237e;
          font-weight: 600;
        }

        .total-value {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #1a237e;
        }

        .total-note {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
          text-align: right;
        }

        /* Free Shipping Progress */
        .free-shipping-progress {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1rem;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .progress-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #1a237e;
        }

        .progress-amount {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          color: #666;
        }

        .progress-bar {
          height: 6px;
          background: rgba(0, 0, 0, 0.1);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #1a237e, #3949ab);
          border-radius: 3px;
          transition: width 0.5s ease;
        }

        .progress-labels {
          display: flex;
          justify-content: space-between;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.75rem;
          color: #666;
        }

        /* Savings Message */
        .savings-message {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(46, 125, 50, 0.1);
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid rgba(46, 125, 50, 0.2);
        }

        .savings-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .savings-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .savings-content strong {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #2e7d32;
          font-weight: 600;
        }

        .savings-content span {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .summary-header {
            padding: 1rem 1.5rem;
          }

          .summary-content {
            padding: 1rem 1.5rem;
          }

          .total-value {
            font-size: 1.5rem;
          }

          .progress-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .progress-amount {
            font-size: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .summary-title {
            font-size: 1.3rem;
          }

          .breakdown-label,
          .breakdown-value {
            font-size: 0.9rem;
          }

          .total-label {
            font-size: 1.2rem;
          }

          .total-value {
            font-size: 1.3rem;
          }

          .savings-message {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CartSummary;
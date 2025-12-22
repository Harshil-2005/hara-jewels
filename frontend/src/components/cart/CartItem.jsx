import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiShoppingBag, FiTrash2, FiArrowLeft, FiPlus, FiMinus } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { 
    cartItems, 
    cartTotal, 
    itemCount, 
    shippingCost, 
    taxAmount, 
    grandTotal,
    updateItemQuantity,
    removeItemFromCart,
    clearCart 
  } = useCart();
  
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [updatingItem, setUpdatingItem] = useState(null);

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setUpdatingItem(itemId);
    try {
      updateItemQuantity(itemId, newQuantity);
    } catch (error) {
      toast.error('Failed to update quantity');
    } finally {
      setUpdatingItem(null);
    }
  };

  const handleRemoveItem = async (itemId) => {
    setLoading(true);
    try {
      removeItemFromCart(itemId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    } finally {
      setLoading(false);
    }
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
      toast.success('Cart cleared successfully');
    }
  };

  const handleContinueShopping = () => {
    navigate('/shop');
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Updating your cart...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Hara Jewels</title>
        <meta name="description" content="Review your luxury jewelry selections in the shopping cart." />
      </Helmet>

      <div className="cart-page">
        <div className="container">
          {/* Page Header */}
          <div className="cart-header">
            <div className="cart-header-content">
              <h1 className="cart-title">Shopping Cart</h1>
              <div className="cart-stats">
                <div className="cart-stat">
                  <FiShoppingBag className="stat-icon" />
                  <div>
                    <span className="stat-value">{itemCount}</span>
                    <span className="stat-label">Items</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cart Content */}
          {cartItems.length === 0 ? (
            <motion.div 
              className="empty-cart"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="empty-cart-icon">
                <FiShoppingBag />
              </div>
              <h2 className="empty-cart-title">Your cart is empty</h2>
              <p className="empty-cart-message">
                Discover our exquisite collection of jewelry and add items to your cart.
              </p>
              <div className="empty-cart-actions">
                <button className="btn btn-primary" onClick={handleContinueShopping}>
                  Continue Shopping
                </button>
                <Link to="/custom-design" className="btn btn-secondary">
                  Start Custom Design
                </Link>
              </div>
            </motion.div>
          ) : (
            <div className="cart-content">
              {/* Cart Items */}
              <div className="cart-items-section">
                <div className="cart-items-header">
                  <h2 className="section-title">Your Items ({itemCount})</h2>
                  <button className="clear-cart-btn" onClick={handleClearCart}>
                    <FiTrash2 /> Clear Cart
                  </button>
                </div>

                <div className="cart-items-list">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <CartItem
                        item={item}
                        onQuantityChange={(newQty) => handleQuantityChange(item._id, newQty)}
                        onRemove={() => handleRemoveItem(item._id)}
                        isUpdating={updatingItem === item._id}
                      />
                    </motion.div>
                  ))}
                </div>

                <div className="cart-continue-shopping">
                  <button className="continue-btn" onClick={handleContinueShopping}>
                    <FiArrowLeft /> Continue Shopping
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="cart-summary-section">
                <CartSummary
                  cartTotal={cartTotal}
                  shippingCost={shippingCost}
                  taxAmount={taxAmount}
                  grandTotal={grandTotal}
                  itemCount={itemCount}
                />

                <div className="checkout-actions">
                  <button className="checkout-btn" onClick={handleProceedToCheckout}>
                    Proceed to Checkout
                  </button>
                  
                  <div className="secure-checkout">
                    <div className="secure-badge">🔒</div>
                    <span className="secure-text">Secure SSL Encryption</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="promo-section">
                  <div className="promo-header">
                    <h3 className="promo-title">Have a Promo Code?</h3>
                    <button className="promo-toggle">Apply</button>
                  </div>
                  <div className="promo-input-container">
                    <input
                      type="text"
                      placeholder="Enter promo code"
                      className="promo-input"
                    />
                    <button className="promo-apply-btn">Apply</button>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="trust-badges">
                  <div className="trust-badge">
                    <div className="badge-icon">💎</div>
                    <span className="badge-text">Authentic Certification</span>
                  </div>
                  <div className="trust-badge">
                    <div className="badge-icon">🛡️</div>
                    <span className="badge-text">Lifetime Warranty</span>
                  </div>
                  <div className="trust-badge">
                    <div className="badge-icon">🚚</div>
                    <span className="badge-text">Free Shipping</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Recently Viewed (would be populated from localStorage) */}
          {cartItems.length > 0 && (
            <section className="recently-viewed">
              <h2 className="section-title">You Might Also Like</h2>
              <div className="recent-items">
                {/* Placeholder for recently viewed items */}
                <div className="recent-item-placeholder">
                  <div className="recent-image"></div>
                  <div className="recent-info">
                    <h4>Diamond Stud Earrings</h4>
                    <p className="price">₹95,000</p>
                  </div>
                </div>
                <div className="recent-item-placeholder">
                  <div className="recent-image"></div>
                  <div className="recent-info">
                    <h4>Gold Charm Bracelet</h4>
                    <p className="price">₹55,000</p>
                  </div>
                </div>
                <div className="recent-item-placeholder">
                  <div className="recent-image"></div>
                  <div className="recent-info">
                    <h4>Sapphire Pendant</h4>
                    <p className="price">₹75,000</p>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .cart-page {
          padding: 3rem 0 5rem;
        }

        .loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 60vh;
          text-align: center;
        }

        .loading-container p {
          margin-top: 1rem;
          font-family: 'Montserrat', sans-serif;
          color: #666;
        }

        /* Cart Header */
        .cart-header {
          margin-bottom: 3rem;
        }

        .cart-header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .cart-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          color: #0d1443;
          margin: 0;
        }

        .cart-stats {
          display: flex;
          gap: 2rem;
        }

        .cart-stat {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #f8f9fa;
          padding: 1rem 1.5rem;
          border-radius: 8px;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .stat-icon {
          font-size: 1.5rem;
          color: #1a237e;
        }

        .stat-value {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a237e;
        }

        .stat-label {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Empty Cart */
        .empty-cart {
          text-align: center;
          padding: 4rem 2rem;
          background: #f8f9fa;
          border-radius: 12px;
          max-width: 600px;
          margin: 0 auto;
        }

        .empty-cart-icon {
          font-size: 4rem;
          color: #1a237e;
          margin-bottom: 1.5rem;
          opacity: 0.7;
        }

        .empty-cart-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #1a237e;
          margin: 0 0 1rem 0;
        }

        .empty-cart-message {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          color: #666;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .empty-cart-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Cart Content */
        .cart-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .cart-items-section {
          display: flex;
          flex-direction: column;
        }

        .cart-items-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #1a237e;
          margin: 0;
        }

        .clear-cart-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: #b00020;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          transition: color 0.3s ease;
          padding: 0.5rem 1rem;
          border-radius: 4px;
        }

        .clear-cart-btn:hover {
          background: rgba(176, 0, 32, 0.05);
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .cart-continue-shopping {
          margin-top: auto;
        }

        .continue-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: 2px solid #1a237e;
          color: #1a237e;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          padding: 0.75rem 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 4px;
        }

        .continue-btn:hover {
          background: #1a237e;
          color: white;
        }

        /* Cart Summary Section */
        .cart-summary-section {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .checkout-actions {
          margin-top: 2rem;
        }

        .checkout-btn {
          width: 100%;
          padding: 1rem;
          background: #1a237e;
          color: white;
          border: none;
          font-family: 'Montserrat', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 8px;
          margin-bottom: 1rem;
        }

        .checkout-btn:hover {
          background: #0d1443;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(26, 35, 126, 0.2);
        }

        .secure-checkout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
        }

        .secure-badge {
          font-size: 1.2rem;
        }

        .secure-text {
          font-size: 0.85rem;
        }

        /* Promo Section */
        .promo-section {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .promo-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .promo-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #1a237e;
          margin: 0;
        }

        .promo-toggle {
          background: none;
          border: none;
          color: #1a237e;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          text-decoration: underline;
          cursor: pointer;
          padding: 0;
        }

        .promo-input-container {
          display: flex;
          gap: 0.5rem;
        }

        .promo-input {
          flex: 1;
          padding: 0.75rem 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #333;
          transition: border-color 0.3s ease;
        }

        .promo-input:focus {
          outline: none;
          border-color: #1a237e;
        }

        .promo-apply-btn {
          padding: 0.75rem 1.5rem;
          background: #1a237e;
          color: white;
          border: none;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          cursor: pointer;
          border-radius: 4px;
          transition: background 0.3s ease;
        }

        .promo-apply-btn:hover {
          background: #0d1443;
        }

        /* Trust Badges */
        .trust-badges {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .trust-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.5rem;
        }

        .badge-icon {
          font-size: 1.5rem;
          opacity: 0.8;
        }

        .badge-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.75rem;
          color: #666;
          line-height: 1.2;
        }

        /* Recently Viewed */
        .recently-viewed {
          margin-top: 4rem;
        }

        .recent-items {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }

        .recent-item-placeholder {
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .recent-item-placeholder:hover {
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .recent-image {
          height: 150px;
          background: linear-gradient(45deg, #f5f5f5, #e0e0e0);
          position: relative;
        }

        .recent-image::before {
          content: '💍';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 2rem;
          opacity: 0.5;
        }

        .recent-info {
          padding: 1rem;
        }

        .recent-info h4 {
          font-family: 'Playfair Display', serif;
          font-size: 1rem;
          color: #1a237e;
          margin: 0 0 0.5rem 0;
        }

        .recent-info .price {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: #d4af37;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .cart-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .cart-summary-section {
            position: static;
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .cart-page {
            padding: 2rem 0 3rem;
          }

          .cart-header-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .cart-title {
            font-size: 2rem;
          }

          .cart-stats {
            width: 100%;
            justify-content: center;
          }

          .cart-items-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .clear-cart-btn {
            align-self: flex-end;
          }

          .trust-badges {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .recent-items {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .cart-title {
            font-size: 1.8rem;
          }

          .cart-stat {
            padding: 0.75rem 1rem;
          }

          .empty-cart-actions {
            flex-direction: column;
          }

          .empty-cart-actions .btn {
            width: 100%;
          }

          .recent-items {
            grid-template-columns: 1fr;
          }

          .promo-input-container {
            flex-direction: column;
          }

          .promo-apply-btn {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
};

export default CartPage;
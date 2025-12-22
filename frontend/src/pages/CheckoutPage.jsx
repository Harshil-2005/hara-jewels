import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiCreditCard, FiTruck, FiMapPin, FiUser, FiLock, FiCheck } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, grandTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirm
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Form states
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
  });

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    saveCard: false,
  });

  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingForm, setBillingForm] = useState({ ...shippingForm });

  const [termsAccepted, setTermsAccepted] = useState(false);

  // Load user data if authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      setShippingForm(prev => ({
        ...prev,
        firstName: user.name?.split(' ')[0] || '',
        lastName: user.name?.split(' ').slice(1).join(' ') || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [isAuthenticated, user]);

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingForm(prev => ({
      ...prev,
      [name]: value,
    }));

    if (billingSameAsShipping) {
      setBillingForm(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPaymentForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBillingForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateShipping = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
    for (const field of requiredFields) {
      if (!shippingForm[field].trim()) {
        toast.error(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }

    if (!/^\d{10}$/.test(shippingForm.phone)) {
      toast.error('Please enter a valid 10-digit phone number');
      return false;
    }

    if (!/^\d{6}$/.test(shippingForm.zipCode)) {
      toast.error('Please enter a valid 6-digit PIN code');
      return false;
    }

    return true;
  };

  const validatePayment = () => {
    if (paymentMethod === 'card') {
      if (!/^\d{16}$/.test(paymentForm.cardNumber.replace(/\s/g, ''))) {
        toast.error('Please enter a valid 16-digit card number');
        return false;
      }

      if (!paymentForm.cardName.trim()) {
        toast.error('Please enter name on card');
        return false;
      }

      if (!/^\d{2}\/\d{2}$/.test(paymentForm.expiry)) {
        toast.error('Please enter expiry date in MM/YY format');
        return false;
      }

      if (!/^\d{3,4}$/.test(paymentForm.cvv)) {
        toast.error('Please enter a valid CVV');
        return false;
      }
    }

    if (!termsAccepted) {
      toast.error('Please accept the terms and conditions');
      return false;
    }

    return true;
  };

  const handleNextStep = () => {
    if (activeStep === 1) {
      if (validateShipping()) {
        setActiveStep(2);
      }
    } else if (activeStep === 2) {
      if (validatePayment()) {
        setActiveStep(3);
      }
    }
  };

  const handlePrevStep = () => {
    setActiveStep(prev => prev - 1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Clear cart
      clearCart();

      toast.success('Order placed successfully!', {
        icon: '🎉',
        duration: 5000,
        style: {
          background: '#1a237e',
          color: '#fff',
          border: '2px solid #d4af37',
        },
      });

      // Redirect to order confirmation
      navigate('/order-confirmation', {
        state: {
          orderNumber: `HJ${Date.now().toString().slice(-8)}`,
          orderTotal: grandTotal,
          shippingAddress: shippingForm,
        },
      });
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
      console.error('Order placement error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Processing your order...</p>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout - Hara Jewels</title>
        <meta name="description" content="Complete your luxury jewelry purchase securely." />
      </Helmet>

      <div className="checkout-page">
        <div className="container">
          {/* Checkout Header */}
          <div className="checkout-header">
            <h1 className="checkout-title">Checkout</h1>
            <div className="checkout-steps">
              {['Shipping', 'Payment', 'Confirmation'].map((step, index) => (
                <div
                  key={step}
                  className={`step ${index + 1 === activeStep ? 'active' : ''} ${index + 1 < activeStep ? 'completed' : ''}`}
                >
                  <div className="step-number">
                    {index + 1 < activeStep ? <FiCheck /> : index + 1}
                  </div>
                  <span className="step-label">{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="checkout-content">
            {/* Left Column - Forms */}
            <div className="checkout-forms">
              {/* Shipping Address */}
              {activeStep === 1 && (
                <motion.div
                  className="form-section"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="form-header">
                    <FiMapPin className="form-icon" />
                    <h2 className="form-title">Shipping Address</h2>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={shippingForm.firstName}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={shippingForm.lastName}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={shippingForm.email}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={shippingForm.phone}
                        onChange={handleShippingChange}
                        placeholder="10-digit number"
                        maxLength="10"
                        required
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="address">Street Address *</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={shippingForm.address}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="city">City *</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={shippingForm.city}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="state">State *</label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        value={shippingForm.state}
                        onChange={handleShippingChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="zipCode">PIN Code *</label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={shippingForm.zipCode}
                        onChange={handleShippingChange}
                        placeholder="6 digits"
                        maxLength="6"
                        required
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="country">Country</label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        value={shippingForm.country}
                        onChange={handleShippingChange}
                        disabled
                      />
                    </div>
                  </div>

                  {/* Billing Address Toggle */}
                  <div className="billing-toggle">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={billingSameAsShipping}
                        onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      Billing address same as shipping
                    </label>
                  </div>

                  {!billingSameAsShipping && (
                    <div className="billing-address">
                      <h3 className="billing-title">Billing Address</h3>
                      <div className="form-grid">
                        <div className="form-group full-width">
                          <label htmlFor="billingAddress">Street Address</label>
                          <input
                            type="text"
                            id="billingAddress"
                            name="address"
                            value={billingForm.address}
                            onChange={handleBillingChange}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Payment Method */}
              {activeStep === 2 && (
                <motion.div
                  className="form-section"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="form-header">
                    <FiCreditCard className="form-icon" />
                    <h2 className="form-title">Payment Method</h2>
                  </div>

                  <div className="payment-methods">
                    {['card', 'upi', 'netbanking', 'cod'].map((method) => (
                      <div
                        key={method}
                        className={`payment-method ${paymentMethod === method ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod(method)}
                      >
                        <div className="method-radio">
                          <div className="radio-dot"></div>
                        </div>
                        <div className="method-info">
                          <span className="method-name">
                            {method === 'card' && 'Credit/Debit Card'}
                            {method === 'upi' && 'UPI'}
                            {method === 'netbanking' && 'Net Banking'}
                            {method === 'cod' && 'Cash on Delivery'}
                          </span>
                          <span className="method-description">
                            {method === 'card' && 'Pay with your card'}
                            {method === 'upi' && 'Pay using UPI apps'}
                            {method === 'netbanking' && 'Pay via net banking'}
                            {method === 'cod' && 'Pay when delivered'}
                          </span>
                        </div>
                        {method === 'card' && <FiCreditCard className="method-icon" />}
                      </div>
                    ))}
                  </div>

                  {/* Card Details */}
                  {paymentMethod === 'card' && (
                    <div className="card-details">
                      <div className="form-grid">
                        <div className="form-group full-width">
                          <label htmlFor="cardNumber">Card Number *</label>
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            value={paymentForm.cardNumber}
                            onChange={handlePaymentChange}
                            placeholder="1234 5678 9012 3456"
                            maxLength="19"
                          />
                        </div>

                        <div className="form-group full-width">
                          <label htmlFor="cardName">Name on Card *</label>
                          <input
                            type="text"
                            id="cardName"
                            name="cardName"
                            value={paymentForm.cardName}
                            onChange={handlePaymentChange}
                            placeholder="John Doe"
                          />
                        </div>

                        <div className="form-group">
                          <label htmlFor="expiry">Expiry Date *</label>
                          <input
                            type="text"
                            id="expiry"
                            name="expiry"
                            value={paymentForm.expiry}
                            onChange={handlePaymentChange}
                            placeholder="MM/YY"
                            maxLength="5"
                          />
                        </div>

                        <div className="form-group">
                          <label htmlFor="cvv">CVV *</label>
                          <input
                            type="password"
                            id="cvv"
                            name="cvv"
                            value={paymentForm.cvv}
                            onChange={handlePaymentChange}
                            placeholder="123"
                            maxLength="4"
                          />
                        </div>

                        <div className="form-group full-width">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              name="saveCard"
                              checked={paymentForm.saveCard}
                              onChange={handlePaymentChange}
                            />
                            <span className="checkmark"></span>
                            Save card for future purchases
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Terms & Conditions */}
                  <div className="terms-section">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      I agree to the{' '}
                      <a href="/terms" className="terms-link">
                        Terms & Conditions
                      </a>{' '}
                      and{' '}
                      <a href="/privacy" className="terms-link">
                        Privacy Policy
                      </a>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* Order Confirmation */}
              {activeStep === 3 && (
                <motion.div
                  className="form-section"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="form-header">
                    <FiCheck className="form-icon" />
                    <h2 className="form-title">Order Confirmation</h2>
                  </div>

                  <div className="order-summary-details">
                    <div className="confirmation-message">
                      <div className="confirmation-icon">✓</div>
                      <h3 className="confirmation-title">Ready to Place Your Order?</h3>
                      <p className="confirmation-text">
                        Please review your order details below before confirming your purchase.
                      </p>
                    </div>

                    {/* Shipping Details */}
                    <div className="details-section">
                      <h4 className="details-title">
                        <FiTruck /> Shipping Details
                      </h4>
                      <div className="details-content">
                        <p>
                          <strong>{shippingForm.firstName} {shippingForm.lastName}</strong><br />
                          {shippingForm.address}<br />
                          {shippingForm.city}, {shippingForm.state} {shippingForm.zipCode}<br />
                          {shippingForm.country}<br />
                          📞 {shippingForm.phone}<br />
                          ✉️ {shippingForm.email}
                        </p>
                      </div>
                    </div>

                    {/* Payment Details */}
                    <div className="details-section">
                      <h4 className="details-title">
                        <FiCreditCard /> Payment Method
                      </h4>
                      <div className="details-content">
                        <p>
                          <strong>
                            {paymentMethod === 'card' && 'Credit/Debit Card'}
                            {paymentMethod === 'upi' && 'UPI'}
                            {paymentMethod === 'netbanking' && 'Net Banking'}
                            {paymentMethod === 'cod' && 'Cash on Delivery'}
                          </strong>
                          {paymentMethod === 'card' && (
                            <>
                              <br />Card ending in {paymentForm.cardNumber.slice(-4)}
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Secure Checkout */}
                    <div className="secure-checkout-notice">
                      <FiLock className="lock-icon" />
                      <div>
                        <strong>Secure SSL Encryption</strong>
                        <p>Your payment information is encrypted and secure.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              <div className="checkout-navigation">
                {activeStep > 1 && (
                  <button className="btn btn-secondary" onClick={handlePrevStep}>
                    Back
                  </button>
                )}
                
                {activeStep < 3 ? (
                  <button className="btn btn-primary" onClick={handleNextStep}>
                    Continue to {activeStep === 1 ? 'Payment' : 'Review'}
                  </button>
                ) : (
                  <button className="btn btn-gold" onClick={handlePlaceOrder}>
                    Place Order
                  </button>
                )}
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="checkout-summary">
              <div className="summary-card">
                <h2 className="summary-title">Order Summary</h2>
                
                {/* Order Items */}
                <div className="order-items">
                  {cartItems.map((item) => {
                    const salePrice = item.discount > 0 
                      ? item.price * (1 - item.discount / 100)
                      : item.price;
                    const total = salePrice * item.quantity;

                    return (
                      <div key={item._id} className="order-item">
                        <div className="item-image">
                          <img src={item.featuredImage} alt={item.name} />
                          <span className="item-quantity">{item.quantity}</span>
                        </div>
                        <div className="item-details">
                          <h4 className="item-name">{item.name}</h4>
                          <div className="item-meta">
                            <span className="item-material capitalize">{item.material?.replace('-', ' ')}</span>
                          </div>
                        </div>
                        <div className="item-price">
                          {formatPrice(total)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Price Breakdown */}
                <div className="price-breakdown">
                  <div className="price-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                  <div className="price-row">
                    <span>Shipping</span>
                    <span className="free">FREE</span>
                  </div>
                  <div className="price-row">
                    <span>Tax (GST)</span>
                    <span>Included</span>
                  </div>
                  <div className="price-row total">
                    <span>Total</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {/* Help Section */}
                <div className="checkout-help">
                  <h4 className="help-title">Need Help?</h4>
                  <p className="help-text">
                    Call us at <strong>+91 98765 43210</strong> or email{' '}
                    <a href="mailto:support@harajewels.com">support@harajewels.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .checkout-page {
          padding: 3rem 0 5rem;
          background: #f8f9fa;
          min-height: 100vh;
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

        /* Checkout Header */
        .checkout-header {
          margin-bottom: 3rem;
          text-align: center;
        }

        .checkout-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          color: #0d1443;
          margin: 0 0 2rem 0;
        }

        .checkout-steps {
          display: flex;
          justify-content: center;
          gap: 2rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e0e0e0;
          color: #666;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .step.active .step-number {
          background: #1a237e;
          color: white;
          transform: scale(1.1);
        }

        .step.completed .step-number {
          background: #2e7d32;
          color: white;
        }

        .step-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .step.active .step-label {
          color: #1a237e;
          font-weight: 600;
        }

        /* Checkout Content */
        .checkout-content {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 3rem;
        }

        /* Forms Section */
        .checkout-forms {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .form-section {
          margin-bottom: 2rem;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .form-icon {
          font-size: 1.5rem;
          color: #1a237e;
        }

        .form-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          color: #1a237e;
          margin: 0;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group.full-width {
          grid-column: 1 / -1;
        }

        .form-group label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          color: #1a237e;
        }

        .form-group input {
          padding: 0.75rem 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #333;
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: #1a237e;
          box-shadow: 0 0 0 3px rgba(26, 35, 126, 0.1);
        }

        .form-group input:disabled {
          background: #f5f5f5;
          cursor: not-allowed;
        }

        /* Billing Toggle */
        .billing-toggle {
          margin: 1.5rem 0;
        }

        /* Payment Methods */
        .payment-methods {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }

        .payment-method {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .payment-method:hover {
          border-color: #1a237e;
        }

        .payment-method.selected {
          background: rgba(26, 35, 126, 0.05);
          border-color: #1a237e;
        }

        .method-radio {
          width: 20px;
          height: 20px;
          border: 2px solid #ccc;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .payment-method.selected .method-radio {
          border-color: #1a237e;
        }

        .method-radio .radio-dot {
          width: 10px;
          height: 10px;
          background: #1a237e;
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .payment-method.selected .radio-dot {
          opacity: 1;
        }

        .method-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .method-name {
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          color: #333;
        }

        .method-description {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
        }

        .method-icon {
          color: #1a237e;
          font-size: 1.2rem;
        }

        /* Card Details */
        .card-details {
          margin: 2rem 0;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        /* Terms Section */
        .terms-section {
          margin: 2rem 0;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
        }

        .checkbox-label input {
          display: none;
        }

        .checkmark {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(0, 0, 0, 0.2);
          border-radius: 4px;
          position: relative;
          flex-shrink: 0;
        }

        .checkbox-label input:checked + .checkmark {
          background: #1a237e;
          border-color: #1a237e;
        }

        .checkbox-label input:checked + .checkmark::after {
          content: '✓';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 0.9rem;
          font-weight: bold;
        }

        .terms-link {
          color: #1a237e;
          text-decoration: none;
          font-weight: 600;
        }

        .terms-link:hover {
          text-decoration: underline;
        }

        /* Order Confirmation */
        .order-summary-details {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .confirmation-message {
          text-align: center;
          padding: 2rem;
          background: rgba(46, 125, 50, 0.1);
          border-radius: 8px;
          border: 1px solid rgba(46, 125, 50, 0.2);
        }

        .confirmation-icon {
          font-size: 3rem;
          color: #2e7d32;
          margin-bottom: 1rem;
        }

        .confirmation-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          color: #1a237e;
          margin: 0 0 0.5rem 0;
        }

        .confirmation-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          color: #666;
          margin: 0;
          line-height: 1.6;
        }

        .details-section {
          background: #f8f9fa;
          border-radius: 8px;
          padding: 1.5rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .details-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #1a237e;
          margin: 0 0 1rem 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .details-content {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #333;
          line-height: 1.6;
        }

        .secure-checkout-notice {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(26, 35, 126, 0.05);
          border-radius: 8px;
          border: 1px solid rgba(26, 35, 126, 0.1);
        }

        .lock-icon {
          font-size: 1.5rem;
          color: #1a237e;
          flex-shrink: 0;
        }

        .secure-checkout-notice strong {
          display: block;
          font-family: 'Montserrat', sans-serif;
          color: #1a237e;
          margin-bottom: 0.25rem;
        }

        .secure-checkout-notice p {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          margin: 0;
        }

        /* Navigation Buttons */
        .checkout-navigation {
          display: flex;
          justify-content: space-between;
          padding-top: 2rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        /* Order Summary */
        .checkout-summary {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .summary-card {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .summary-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          color: #1a237e;
          margin: 0 0 1.5rem 0;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        /* Order Items */
        .order-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
          max-height: 300px;
          overflow-y: auto;
          padding-right: 0.5rem;
        }

        .order-items::-webkit-scrollbar {
          width: 4px;
        }

        .order-items::-webkit-scrollbar-track {
          background: #f1f1f1;
        }

        .order-items::-webkit-scrollbar-thumb {
          background: #1a237e;
          border-radius: 2px;
        }

        .order-item {
          display: flex;
          gap: 1rem;
          align-items: center;
          padding: 0.75rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .item-image {
          position: relative;
          width: 60px;
          height: 60px;
          border-radius: 4px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .item-quantity {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #1a237e;
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.7rem;
          font-weight: 600;
        }

        .item-details {
          flex: 1;
          min-width: 0;
        }

        .item-name {
          font-family: 'Playfair Display', serif;
          font-size: 0.95rem;
          color: #1a237e;
          margin: 0 0 0.25rem 0;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .item-meta {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          color: #666;
        }

        .item-price {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1a237e;
          flex-shrink: 0;
        }

        /* Price Breakdown */
        .price-breakdown {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .price-row {
          display: flex;
          justify-content: space-between;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #666;
        }

        .price-row.total {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1a237e;
        }

        .price-row .free {
          color: #2e7d32;
          font-weight: 600;
        }

        /* Help Section */
        .checkout-help {
          text-align: center;
          padding: 1.5rem;
          background: rgba(26, 35, 126, 0.05);
          border-radius: 8px;
        }

        .help-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          color: #1a237e;
          margin: 0 0 0.5rem 0;
        }

        .help-text {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          margin: 0;
          line-height: 1.5;
        }

        .help-text a {
          color: #1a237e;
          text-decoration: none;
          font-weight: 600;
        }

        .help-text a:hover {
          text-decoration: underline;
        }

        /* Buttons */
        .btn {
          padding: 0.75rem 2rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: #1a237e;
          color: white;
        }

        .btn-primary:hover {
          background: #0d1443;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(26, 35, 126, 0.2);
        }

        .btn-secondary {
          background: transparent;
          color: #1a237e;
          border: 2px solid #1a237e;
        }

        .btn-secondary:hover {
          background: #1a237e;
          color: white;
        }

        .btn-gold {
          background: #d4af37;
          color: #0d1443;
          font-weight: 700;
        }

        .btn-gold:hover {
          background: #c19b2e;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(212, 175, 55, 0.2);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .checkout-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .checkout-summary {
            position: static;
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .checkout-page {
            padding: 2rem 0 3rem;
          }

          .checkout-title {
            font-size: 2rem;
          }

          .checkout-steps {
            gap: 1rem;
          }

          .step-label {
            font-size: 0.8rem;
          }

          .form-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .checkout-forms,
          .summary-card {
            padding: 1.5rem;
          }

          .order-items {
            max-height: 200px;
          }
        }

        @media (max-width: 480px) {
          .checkout-title {
            font-size: 1.8rem;
          }

          .checkout-steps {
            flex-direction: column;
            align-items: center;
            gap: 1.5rem;
          }

          .step {
            flex-direction: row;
            gap: 1rem;
            width: 100%;
          }

          .checkout-navigation {
            flex-direction: column;
            gap: 1rem;
          }

          .btn {
            width: 100%;
          }

          .payment-method {
            padding: 0.75rem;
          }
        }

        .capitalize {
          text-transform: capitalize;
        }
      `}</style>
    </>
  );
};

export default CheckoutPage;
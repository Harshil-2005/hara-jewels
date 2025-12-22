import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { MdDiamond } from 'react-icons/md';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Footer links data
  const shopLinks = [
    { path: '/shop?category=rings', label: 'Rings' },
    { path: '/shop?category=necklaces', label: 'Necklaces' },
    { path: '/shop?category=earrings', label: 'Earrings' },
    { path: '/shop?category=bracelets', label: 'Bracelets' },
    { path: '/custom-design', label: 'Custom Design' },
    { path: '/shop?sort=newest', label: 'New Arrivals' },
    { path: '/shop?sort=rating', label: 'Best Sellers' },
  ];

  const companyLinks = [
    { path: '/about', label: 'About Us' },
    { path: '/about#heritage', label: 'Our Heritage' },
    { path: '/about#craftsmanship', label: 'Craftsmanship' },
    { path: '/contact', label: 'Contact Us' },
    { path: '/contact#stores', label: 'Store Locator' },
    { path: '/careers', label: 'Careers' },
  ];

  const customerServiceLinks = [
    { path: '/contact#faq', label: 'FAQ' },
    { path: '/contact#shipping', label: 'Shipping & Delivery' },
    { path: '/contact#returns', label: 'Returns & Exchanges' },
    { path: '/contact#warranty', label: 'Warranty' },
    { path: '/contact#size-guide', label: 'Size Guide' },
    { path: '/contact#jewelry-care', label: 'Jewelry Care' },
  ];

  const socialLinks = [
    { icon: <FiFacebook />, url: 'https://facebook.com/harajewels', label: 'Facebook' },
    { icon: <FiInstagram />, url: 'https://instagram.com/harajewels', label: 'Instagram' },
    { icon: <FiTwitter />, url: 'https://twitter.com/harajewels', label: 'Twitter' },
    { icon: <FiYoutube />, url: 'https://youtube.com/harajewels', label: 'YouTube' },
  ];

  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <MdDiamond className="newsletter-icon" />
              <h3 className="newsletter-title">Stay in the Loop</h3>
              <p className="newsletter-subtitle">
                Subscribe for exclusive updates, new collections, and special offers
              </p>
            </div>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-button">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column brand-column">
              <Link to="/" className="footer-logo">
                <MdDiamond className="logo-icon" />
                <span className="logo-text">
                  <span className="logo-main">Hara</span>
                  <span className="logo-sub">Jewels</span>
                </span>
              </Link>
              <p className="brand-description">
                Crafting timeless elegance since 1995. Each piece tells a story of 
                exceptional craftsmanship and enduring beauty.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <FiPhone className="contact-icon" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="contact-item">
                  <FiMail className="contact-icon" />
                  <span>info@harajewels.com</span>
                </div>
                <div className="contact-item">
                  <FiMapPin className="contact-icon" />
                  <span>123 Jewel Street, Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Shop Links */}
            <div className="footer-column">
              <h4 className="footer-heading">Shop</h4>
              <ul className="footer-links">
                {shopLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="footer-column">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                {companyLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div className="footer-column">
              <h4 className="footer-heading">Customer Service</h4>
              <ul className="footer-links">
                {customerServiceLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect With Us */}
            <div className="footer-column">
              <h4 className="footer-heading">Connect With Us</h4>
              <div className="social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              <div className="payment-methods">
                <p className="payment-title">Secure Payment Methods</p>
                <div className="payment-icons">
                  <span className="payment-icon">💳</span>
                  <span className="payment-icon">🏦</span>
                  <span className="payment-icon">📱</span>
                  <span className="payment-icon">💰</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} Hara Jewels. All rights reserved.
            </p>
            <div className="legal-links">
              <Link to="/privacy" className="legal-link">
                Privacy Policy
              </Link>
              <Link to="/terms" className="legal-link">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="legal-link">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .footer {
          background: #0d1443;
          color: #fff;
          margin-top: auto;
        }

        /* Newsletter Section */
        .newsletter-section {
          background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%);
          padding: 3rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .newsletter-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .newsletter-text {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .newsletter-icon {
          font-size: 2.5rem;
          color: #d4af37;
        }

        .newsletter-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          margin: 0 0 0.5rem 0;
          color: #fff;
        }

        .newsletter-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          min-width: 400px;
        }

        .newsletter-input {
          flex: 1;
          padding: 0.8rem 1.2rem;
          border: 2px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          border-radius: 0;
          transition: all 0.3s ease;
        }

        .newsletter-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .newsletter-input:focus {
          outline: none;
          border-color: #d4af37;
          background: rgba(255, 255, 255, 0.15);
        }

        .newsletter-button {
          padding: 0.8rem 2rem;
          background: #d4af37;
          color: #0d1443;
          border: 2px solid #d4af37;
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .newsletter-button:hover {
          background: transparent;
          color: #d4af37;
        }

        /* Main Footer */
        .footer-main {
          padding: 4rem 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr repeat(4, 1fr);
          gap: 3rem;
        }

        /* Brand Column */
        .brand-column {
          max-width: 300px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          margin-bottom: 1.5rem;
        }

        .footer-logo .logo-icon {
          font-size: 2rem;
          color: #d4af37;
        }

        .footer-logo .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .footer-logo .logo-main {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #fff;
          letter-spacing: 1px;
        }

        .footer-logo .logo-sub {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #d4af37;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .brand-description {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 2rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .contact-icon {
          color: #d4af37;
          font-size: 1.1rem;
        }

        /* Footer Columns */
        .footer-column {
          display: flex;
          flex-direction: column;
        }

        .footer-heading {
          font-family: 'Playfair Display', serif;
          font-size: 1.3rem;
          font-weight: 600;
          color: #fff;
          margin: 0 0 1.5rem 0;
          position: relative;
          padding-bottom: 0.5rem;
        }

        .footer-heading::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 2px;
          background: #d4af37;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .footer-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
        }

        .footer-link:hover {
          color: #d4af37;
          transform: translateX(5px);
        }

        /* Social Links */
        .social-links {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          border-radius: 50%;
          font-size: 1.2rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .social-link:hover {
          background: #d4af37;
          color: #0d1443;
          transform: translateY(-3px);
        }

        /* Payment Methods */
        .payment-title {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1rem;
        }

        .payment-icons {
          display: flex;
          gap: 1rem;
        }

        .payment-icon {
          font-size: 1.5rem;
          opacity: 0.8;
          transition: opacity 0.3s ease;
        }

        .payment-icon:hover {
          opacity: 1;
        }

        /* Footer Bottom */
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.5rem 0;
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .copyright {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
          margin: 0;
        }

        .legal-links {
          display: flex;
          gap: 2rem;
        }

        .legal-link {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .legal-link:hover {
          color: #d4af37;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }

          .brand-column {
            grid-column: span 2;
            max-width: 100%;
          }

          .newsletter-form {
            min-width: 300px;
          }
        }

        @media (max-width: 768px) {
          .newsletter-content {
            flex-direction: column;
            text-align: center;
            gap: 1.5rem;
          }

          .newsletter-text {
            flex-direction: column;
            gap: 0.5rem;
          }

          .newsletter-form {
            width: 100%;
            min-width: auto;
          }

          .footer-grid {
            grid-template-columns: 1fr;
          }

          .brand-column {
            grid-column: span 1;
          }

          .footer-bottom-content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .legal-links {
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
          }
        }

        @media (max-width: 480px) {
          .newsletter-form {
            flex-direction: column;
          }

          .newsletter-button {
            width: 100%;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
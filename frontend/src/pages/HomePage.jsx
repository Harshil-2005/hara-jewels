import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import HeroBanner from '../components/home/HeroBanner';
import FeaturedCollections from '../components/home/FeaturedCollections';
import MissionSection from '../components/home/MissionSection';
import Commitment from '../components/home/Commitment';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/layout/Newsletter';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Hara Jewels - Luxury Jewelry & Fine Diamonds</title>
        <meta name="description" content="Discover exquisite luxury jewelry at Hara Jewels. Fine diamonds, gold, and custom designs crafted with passion since 1995." />
        <meta name="keywords" content="luxury jewelry, diamonds, gold rings, engagement rings, wedding jewelry, custom design" />
      </Helmet>

      {/* Hero Banner */}
      <HeroBanner />

      {/* Featured Collections */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-title fade-in">
            <h2>Featured Collections</h2>
            <p className="section-subtitle">Curated excellence for every occasion</p>
          </div>
          <FeaturedCollections />
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="new-arrivals-banner">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="new-arrivals-content"
          >
            <div className="new-arrivals-text">
              <span className="badge badge-new">New Collection</span>
              <h3>Diamond Dreams</h3>
              <p>Experience our latest collection featuring rare diamonds and innovative designs</p>
              <Link to="/shop?sort=newest" className="btn btn-gold">
                Explore Collection
              </Link>
            </div>
            <div className="new-arrivals-image">
              {/* Image would go here */}
              <div className="image-placeholder"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <MissionSection />

      {/* Best Sellers */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Best Sellers</h2>
            <p className="section-subtitle">Our most loved pieces by customers worldwide</p>
          </div>
          <div className="best-sellers-grid">
            {/* Best seller products would go here */}
            <div className="best-seller-card">
              <div className="best-seller-image"></div>
              <div className="best-seller-info">
                <h4>Eternal Diamond Ring</h4>
                <p className="price">₹1,25,000</p>
              </div>
            </div>
            <div className="best-seller-card">
              <div className="best-seller-image"></div>
              <div className="best-seller-info">
                <h4>Sapphire Pendant</h4>
                <p className="price">₹75,000</p>
              </div>
            </div>
            <div className="best-seller-card">
              <div className="best-seller-image"></div>
              <div className="best-seller-info">
                <h4>Gold Charm Bracelet</h4>
                <p className="price">₹55,000</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link to="/shop?sort=rating" className="btn btn-secondary">
              View All Best Sellers
            </Link>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <Commitment />

      {/* Custom Design CTA */}
      <section className="custom-design-cta bg-royal">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="cta-content"
          >
            <div className="cta-text">
              <h3>Create Your Masterpiece</h3>
              <p>Bring your vision to life with our bespoke jewelry design service</p>
              <ul className="cta-features">
                <li>✓ One-on-one design consultation</li>
                <li>✓ Handcrafted by master artisans</li>
                <li>✓ Ethically sourced materials</li>
                <li>✓ Lifetime warranty</li>
              </ul>
            </div>
            <div className="cta-action">
              <Link to="/custom-design" className="btn btn-gold">
                Start Designing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />

      {/* Styles */}
      <style jsx>{`
        .section {
          padding: 5rem 0;
        }

        .section-title {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-subtitle {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          color: #666;
          margin-top: 0.5rem;
        }

        .bg-light {
          background-color: #f8f9fa;
        }

        .bg-royal {
          background: linear-gradient(135deg, #0d1443 0%, #1a237e 100%);
          color: white;
        }

        .text-center {
          text-align: center;
        }

        .mt-4 {
          margin-top: 2rem;
        }

        /* New Arrivals Banner */
        .new-arrivals-banner {
          background: linear-gradient(45deg, #1a237e, #3949ab);
          color: white;
          padding: 4rem 0;
        }

        .new-arrivals-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
        }

        .new-arrivals-text {
          flex: 1;
        }

        .badge-new {
          background: #d4af37;
          color: #0d1443;
          padding: 0.5rem 1rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          display: inline-block;
          margin-bottom: 1rem;
        }

        .new-arrivals-text h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          margin: 0 0 1rem 0;
          color: white;
        }

        .new-arrivals-text p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .new-arrivals-image {
          flex: 1;
          height: 300px;
          background: linear-gradient(45deg, rgba(212, 175, 55, 0.1), rgba(57, 73, 171, 0.1));
          border: 2px solid rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .new-arrivals-image::before {
          content: '💎';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 5rem;
          opacity: 0.3;
        }

        /* Best Sellers */
        .best-sellers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .best-seller-card {
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .best-seller-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
        }

        .best-seller-image {
          height: 200px;
          background: linear-gradient(45deg, #f5f5f5, #e0e0e0);
          position: relative;
        }

        .best-seller-image::before {
          content: '💍';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 3rem;
        }

        .best-seller-info {
          padding: 1.5rem;
        }

        .best-seller-info h4 {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          margin: 0 0 0.5rem 0;
          color: #1a237e;
        }

        .price {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #d4af37;
          margin: 0;
        }

        /* Custom Design CTA */
        .custom-design-cta {
          padding: 5rem 0;
        }

        .cta-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
        }

        .cta-text {
          flex: 1;
        }

        .cta-text h3 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          margin: 0 0 1rem 0;
          color: white;
        }

        .cta-text p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .cta-features {
          list-style: none;
          padding: 0;
          margin: 0 0 2rem 0;
        }

        .cta-features li {
          font-family: 'Montserrat', sans-serif;
          margin-bottom: 0.8rem;
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .cta-action {
          flex-shrink: 0;
        }

        /* Animations */
        .fade-in {
          animation: fadeIn 1s ease-in;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .new-arrivals-content,
          .cta-content {
            flex-direction: column;
            text-align: center;
            gap: 2rem;
          }

          .new-arrivals-image {
            width: 100%;
            height: 250px;
          }

          .best-sellers-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .section {
            padding: 3rem 0;
          }

          .new-arrivals-text h3,
          .cta-text h3 {
            font-size: 2rem;
          }

          .best-sellers-grid {
            grid-template-columns: 1fr;
          }

          .custom-design-cta {
            padding: 3rem 0;
          }
        }

        @media (max-width: 480px) {
          .new-arrivals-text h3,
          .cta-text h3 {
            font-size: 1.8rem;
          }

          .new-arrivals-text p,
          .cta-text p {
            font-size: 1rem;
          }

          .new-arrivals-image {
            height: 200px;
          }
        }
      `}</style>
    </>
  );
};

export default HomePage;
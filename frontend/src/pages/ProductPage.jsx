import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { FiHeart, FiShare2, FiTruck, FiShield, FiStar, FiChevronLeft } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import ProductImages from '../components/product/ProductImages';
import ProductInfo from '../components/product/ProductInfo';
import ProductDetails from '../components/product/ProductDetails';
import AddToCart from '../components/product/AddToCart';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItemToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await productService.getProductById(id);
      
      if (result.success) {
        setProduct(result.data);
        setSelectedImage(0);
        setQuantity(1);
        
        // Fetch related products
        const relatedResult = await productService.getRelatedProducts(result.data, 4);
        if (relatedResult.success) {
          setRelatedProducts(relatedResult.data || []);
        }
      } else {
        setError(result.error || 'Product not found');
      }
    } catch (err) {
      setError('Failed to load product. Please try again.');
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 10)) {
      setQuantity(newQuantity);
    }
  };

  const handleOptionChange = (optionType, value) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionType]: value,
    }));
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (product.stock <= 0) {
      toast.error('This product is out of stock');
      return;
    }

    addItemToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      salePrice: productService.calculateSalePrice(product.price, product.discount),
      discount: product.discount,
      featuredImage: product.featuredImage,
      slug: product.slug,
      stock: product.stock,
    }, quantity);

    toast.success(`${quantity} × ${product.name} added to cart`, {
      icon: '🛒',
      style: {
        background: '#1a237e',
        color: '#fff',
        border: '1px solid #d4af37',
      },
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const toggleWishlist = () => {
    if (!product) return;
    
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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: `Check out ${product?.name} at Hara Jewels`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <LoadingSpinner />
        <p>Loading luxury details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h2>Product Not Found</h2>
          <p>{error || 'The product you are looking for does not exist.'}</p>
          <button className="btn btn-primary" onClick={() => navigate('/shop')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{product.name} - Hara Jewels</title>
        <meta name="description" content={product.description.substring(0, 160)} />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={product.description.substring(0, 160)} />
        <meta property="og:image" content={product.featuredImage} />
      </Helmet>

      {/* Back Navigation */}
      <div className="product-back-nav">
        <div className="container">
          <button className="back-button" onClick={() => navigate(-1)}>
            <FiChevronLeft /> Back to Shop
          </button>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="product-page">
        <div className="container">
          <div className="product-layout">
            {/* Left Column - Images */}
            <div className="product-images-column">
              <ProductImages
                images={product.images}
                featuredImage={product.featuredImage}
                selectedImage={selectedImage}
                onSelectImage={setSelectedImage}
                productName={product.name}
              />
            </div>

            {/* Middle Column - Info & Actions */}
            <div className="product-info-column">
              {/* Breadcrumb */}
              <div className="product-breadcrumb">
                <span>Home</span>
                <span>/</span>
                <span>Shop</span>
                <span>/</span>
                <span className="capitalize">{product.category}</span>
                <span>/</span>
                <span className="current">{product.name}</span>
              </div>

              {/* Product Header */}
              <div className="product-header">
                <h1 className="product-title">{product.name}</h1>
                <div className="product-actions">
                  <button
                    className={`wishlist-button ${isWishlisted ? 'active' : ''}`}
                    onClick={toggleWishlist}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <FiHeart />
                  </button>
                  <button
                    className="share-button"
                    onClick={handleShare}
                    aria-label="Share product"
                  >
                    <FiShare2 />
                  </button>
                </div>
              </div>

              {/* Rating & Reviews */}
              <div className="product-rating-section">
                <div className="rating-stars">
                  {'★'.repeat(Math.floor(product.rating || 0))}
                  {'☆'.repeat(5 - Math.floor(product.rating || 0))}
                  <span className="rating-value">{product.rating?.toFixed(1) || '0.0'}</span>
                </div>
                <span className="review-count">
                  ({product.numberOfReviews || 0} reviews)
                </span>
                <span className="stock-status">
                  {product.stock > 0 ? (
                    <span className="in-stock">In Stock</span>
                  ) : (
                    <span className="out-of-stock">Out of Stock</span>
                  )}
                </span>
              </div>

              {/* Price */}
              <div className="product-price-section">
                {product.discount > 0 ? (
                  <>
                    <span className="original-price">
                      {productService.formatPrice(product.price)}
                    </span>
                    <span className="sale-price">
                      {productService.formatPrice(
                        productService.calculateSalePrice(product.price, product.discount)
                      )}
                    </span>
                    <span className="discount-badge">
                      Save {product.discount}%
                    </span>
                  </>
                ) : (
                  <span className="price">
                    {productService.formatPrice(product.price)}
                  </span>
                )}
              </div>

              {/* Short Description */}
              <div className="product-short-description">
                <p>{product.description}</p>
              </div>

              {/* Product Options */}
              <ProductInfo
                product={product}
                selectedOptions={selectedOptions}
                onOptionChange={handleOptionChange}
              />

              {/* Add to Cart */}
              <AddToCart
                quantity={quantity}
                onQuantityChange={handleQuantityChange}
                stock={product.stock}
                onAddToCart={handleAddToCart}
                onBuyNow={handleBuyNow}
              />

              {/* Product Features */}
              <div className="product-features">
                <div className="feature">
                  <FiTruck className="feature-icon" />
                  <div>
                    <h4>Free Shipping</h4>
                    <p>On orders above ₹10,000</p>
                  </div>
                </div>
                <div className="feature">
                  <FiShield className="feature-icon" />
                  <div>
                    <h4>Lifetime Warranty</h4>
                    <p>Against manufacturing defects</p>
                  </div>
                </div>
                <div className="feature">
                  <FiStar className="feature-icon" />
                  <div>
                    <h4>Authenticity Guaranteed</h4>
                    <p>With certification</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <ProductDetails product={product} />

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <section className="related-products">
              <h2 className="section-title">You May Also Like</h2>
              <div className="related-products-grid">
                {relatedProducts.slice(0, 4).map((relatedProduct) => (
                  <motion.div
                    key={relatedProduct._id}
                    className="related-product-card"
                    whileHover={{ y: -5 }}
                    onClick={() => navigate(`/product/${relatedProduct._id}`)}
                  >
                    <div className="related-product-image">
                      <img
                        src={relatedProduct.featuredImage}
                        alt={relatedProduct.name}
                        loading="lazy"
                      />
                    </div>
                    <div className="related-product-info">
                      <h4>{relatedProduct.name}</h4>
                      <p className="price">
                        {productService.formatPrice(relatedProduct.price)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .loading-container,
        .error-container {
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

        .error-content {
          max-width: 500px;
          padding: 2rem;
        }

        .error-content h2 {
          color: #1a237e;
          margin-bottom: 1rem;
        }

        .error-content p {
          color: #666;
          margin-bottom: 2rem;
        }

        /* Back Navigation */
        .product-back-nav {
          background: #f8f9fa;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: none;
          color: #666;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .back-button:hover {
          color: #1a237e;
        }

        /* Product Layout */
        .product-page {
          padding: 3rem 0;
        }

        .product-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          margin-bottom: 4rem;
        }

        /* Breadcrumb */
        .product-breadcrumb {
          display: flex;
          gap: 0.5rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .product-breadcrumb span {
          color: #666;
        }

        .product-breadcrumb .current {
          color: #1a237e;
          font-weight: 500;
        }

        .capitalize {
          text-transform: capitalize;
        }

        /* Product Header */
        .product-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .product-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          color: #0d1443;
          margin: 0;
          line-height: 1.2;
          flex: 1;
        }

        .product-actions {
          display: flex;
          gap: 0.5rem;
        }

        .wishlist-button,
        .share-button {
          width: 40px;
          height: 40px;
          border: 1px solid rgba(0, 0, 0, 0.1);
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #666;
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .wishlist-button:hover,
        .share-button:hover {
          border-color: #1a237e;
          color: #1a237e;
        }

        .wishlist-button.active {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
        }

        /* Rating Section */
        .product-rating-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .rating-stars {
          color: #d4af37;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .rating-value {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #666;
          font-weight: 600;
        }

        .review-count {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
        }

        .stock-status {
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

        /* Price Section */
        .product-price-section {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .original-price {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.2rem;
          color: #999;
          text-decoration: line-through;
        }

        .sale-price,
        .price {
          font-family: 'Montserrat', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #1a237e;
        }

        .discount-badge {
          background: #b00020;
          color: white;
          padding: 0.25rem 0.75rem;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: 4px;
        }

        /* Short Description */
        .product-short-description {
          margin-bottom: 2rem;
        }

        .product-short-description p {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.2rem;
          line-height: 1.6;
          color: #666;
          margin: 0;
        }

        /* Product Features */
        .product-features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .feature {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .feature-icon {
          font-size: 1.5rem;
          color: #1a237e;
          flex-shrink: 0;
        }

        .feature h4 {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #1a237e;
          margin: 0 0 0.25rem 0;
        }

        .feature p {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
          margin: 0;
        }

        /* Related Products */
        .related-products {
          margin-top: 4rem;
        }

        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          color: #1a237e;
          text-align: center;
          margin-bottom: 2rem;
        }

        .related-products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .related-product-card {
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.05);
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .related-product-card:hover {
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .related-product-image {
          height: 200px;
          overflow: hidden;
        }

        .related-product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .related-product-card:hover .related-product-image img {
          transform: scale(1.05);
        }

        .related-product-info {
          padding: 1rem;
        }

        .related-product-info h4 {
          font-family: 'Playfair Display', serif;
          font-size: 1.1rem;
          color: #1a237e;
          margin: 0 0 0.5rem 0;
          line-height: 1.3;
        }

        .related-product-info .price {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1a237e;
          margin: 0;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .product-layout {
            gap: 2rem;
          }

          .product-title {
            font-size: 2rem;
          }

          .sale-price,
          .price {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 768px) {
          .product-layout {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .product-images-column {
            order: 2;
          }

          .product-info-column {
            order: 1;
          }

          .product-features {
            grid-template-columns: 1fr;
          }

          .related-products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .product-title {
            font-size: 1.8rem;
          }

          .sale-price,
          .price {
            font-size: 1.5rem;
          }

          .related-products-grid {
            grid-template-columns: 1fr;
          }

          .product-rating-section {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
        }
      `}</style>
    </>
  );
};

export default ProductPage;
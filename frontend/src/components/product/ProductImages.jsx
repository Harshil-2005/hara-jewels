import React, { useState } from 'react';
import { FiZoomIn, FiZoomOut, FiRotateCw } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const ProductImages = ({ images, featuredImage, selectedImage, onSelectImage, productName }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  const allImages = images && images.length > 0 ? images : [featuredImage];

  const handleMouseMove = (e) => {
    if (!isZoomed) return;

    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomPosition({ x, y });
  };

  const handleZoomToggle = () => {
    setIsZoomed(!isZoomed);
    if (!isZoomed) {
      setZoomPosition({ x: 50, y: 50 });
    }
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const openLightbox = () => {
    setShowLightbox(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setShowLightbox(false);
    document.body.style.overflow = 'auto';
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    onSelectImage((selectedImage - 1 + allImages.length) % allImages.length);
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    onSelectImage((selectedImage + 1) % allImages.length);
  };

  return (
    <>
      <div className="product-images">
        {/* Main Image */}
        <div className="main-image-container">
          <div
            className={`main-image-wrapper ${isZoomed ? 'zoomed' : ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
          >
            <img
              src={allImages[selectedImage]}
              alt={`${productName} - View ${selectedImage + 1}`}
              className="main-image"
              style={{ transform: `rotate(${rotation}deg)` }}
              onClick={openLightbox}
              loading="lazy"
            />

            {/* Zoom Overlay */}
            {isZoomed && (
              <div
                className="zoom-overlay"
                style={{
                  backgroundImage: `url(${allImages[selectedImage]})`,
                  backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
              />
            )}

            {/* Image Controls */}
            <div className="image-controls">
              <button
                className={`control-btn ${isZoomed ? 'active' : ''}`}
                onClick={handleZoomToggle}
                aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              >
                {isZoomed ? <FiZoomOut /> : <FiZoomIn />}
              </button>
              <button
                className="control-btn"
                onClick={handleRotate}
                aria-label="Rotate image"
              >
                <FiRotateCw />
              </button>
            </div>

            {/* Image Counter */}
            <div className="image-counter">
              {selectedImage + 1} / {allImages.length}
            </div>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="thumbnail-container">
          {allImages.map((image, index) => (
            <button
              key={index}
              className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
              onClick={() => onSelectImage(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              {/* Close Button */}
              <button className="lightbox-close" onClick={closeLightbox}>
                ✕
              </button>

              {/* Navigation Buttons */}
              <button className="lightbox-nav prev" onClick={handlePrevImage}>
                ‹
              </button>
              <button className="lightbox-nav next" onClick={handleNextImage}>
                ›
              </button>

              {/* Main Image */}
              <div className="lightbox-image-container">
                <img
                  src={allImages[selectedImage]}
                  alt={`${productName} - Full view`}
                  className="lightbox-image"
                />
              </div>

              {/* Thumbnails */}
              <div className="lightbox-thumbnails">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    className={`lightbox-thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => onSelectImage(index)}
                  >
                    <img src={image} alt={`Thumbnail ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styles */}
      <style jsx>{`
        .product-images {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .main-image-container {
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background: #f8f9fa;
          aspect-ratio: 1;
        }

        .main-image-wrapper {
          position: relative;
          width: 100%;
          height: 100%;
          cursor: zoom-in;
        }

        .main-image-wrapper.zoomed {
          cursor: zoom-out;
        }

        .main-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .main-image-wrapper.zoomed .main-image {
          transform: scale(1.5);
        }

        .zoom-overlay {
          position: absolute;
          top: 0;
          left: 100%;
          width: 100%;
          height: 100%;
          background-size: 200%;
          pointer-events: none;
          z-index: 2;
          border-left: 1px solid rgba(0, 0, 0, 0.1);
        }

        .image-controls {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          display: flex;
          gap: 0.5rem;
          z-index: 3;
        }

        .control-btn {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.9);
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

        .control-btn:hover,
        .control-btn.active {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
        }

        .image-counter {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          z-index: 3;
        }

        /* Thumbnails */
        .thumbnail-container {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .thumbnail {
          flex-shrink: 0;
          width: 80px;
          height: 80px;
          border: 2px solid transparent;
          border-radius: 4px;
          overflow: hidden;
          background: #f8f9fa;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }

        .thumbnail:hover {
          border-color: rgba(26, 35, 126, 0.3);
        }

        .thumbnail.active {
          border-color: #1a237e;
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Lightbox */
        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(13, 20, 67, 0.95);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(5px);
        }

        .lightbox-content {
          position: relative;
          width: 90vw;
          height: 90vh;
          max-width: 1200px;
          background: white;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .lightbox-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          background: rgba(0, 0, 0, 0.5);
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 1.5rem;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
        }

        .lightbox-close:hover {
          background: #1a237e;
        }

        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 60px;
          height: 60px;
          background: rgba(0, 0, 0, 0.5);
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 2rem;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-nav:hover {
          background: #1a237e;
        }

        .lightbox-nav.prev {
          left: 1rem;
        }

        .lightbox-nav.next {
          right: 1rem;
        }

        .lightbox-image-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .lightbox-image {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .lightbox-thumbnails {
          display: flex;
          gap: 0.5rem;
          padding: 1rem;
          background: #f8f9fa;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
          overflow-x: auto;
        }

        .lightbox-thumbnail {
          flex-shrink: 0;
          width: 60px;
          height: 60px;
          border: 2px solid transparent;
          border-radius: 4px;
          overflow: hidden;
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }

        .lightbox-thumbnail:hover {
          border-color: rgba(26, 35, 126, 0.3);
        }

        .lightbox-thumbnail.active {
          border-color: #1a237e;
        }

        .lightbox-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .main-image-container {
            aspect-ratio: 4/3;
          }

          .thumbnail {
            width: 60px;
            height: 60px;
          }

          .image-controls {
            bottom: 0.5rem;
            right: 0.5rem;
          }

          .control-btn {
            width: 35px;
            height: 35px;
            font-size: 1rem;
          }

          .lightbox-content {
            width: 95vw;
            height: 95vh;
          }

          .lightbox-nav {
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .main-image-container {
            aspect-ratio: 1;
          }

          .thumbnail-container {
            gap: 0.5rem;
          }

          .thumbnail {
            width: 50px;
            height: 50px;
          }

          .lightbox-nav {
            width: 40px;
            height: 40px;
            font-size: 1.2rem;
          }

          .lightbox-thumbnail {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </>
  );
};

export default ProductImages;
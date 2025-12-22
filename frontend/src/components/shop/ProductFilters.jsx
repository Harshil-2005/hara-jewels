import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { productCategories, productMaterials, gemstones } from '../../services/productService';

const ProductFilters = ({ currentFilters, onFilterChange }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    material: true,
    gemstone: true,
  });

  const [priceRange, setPriceRange] = useState({
    min: currentFilters.minPrice || '',
    max: currentFilters.maxPrice || '',
  });

  // Price ranges for quick selection
  const priceRanges = [
    { label: 'Under ₹10,000', min: 0, max: 10000 },
    { label: '₹10,000 - ₹50,000', min: 10000, max: 50000 },
    { label: '₹50,000 - ₹1,00,000', min: 50000, max: 100000 },
    { label: '₹1,00,000 - ₹5,00,000', min: 100000, max: 500000 },
    { label: 'Above ₹5,00,000', min: 500000, max: null },
  ];

  // Toggle section expansion
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Handle category selection
  const handleCategoryChange = (categoryId) => {
    if (currentFilters.category === categoryId) {
      onFilterChange({ category: null });
    } else {
      onFilterChange({ category: categoryId });
    }
  };

  // Handle material selection
  const handleMaterialChange = (materialId) => {
    if (currentFilters.material === materialId) {
      onFilterChange({ material: null });
    } else {
      onFilterChange({ material: materialId });
    }
  };

  // Handle gemstone selection
  const handleGemstoneChange = (gemstoneId) => {
    if (currentFilters.gemstone === gemstoneId) {
      onFilterChange({ gemstone: null });
    } else {
      onFilterChange({ gemstone: gemstoneId });
    }
  };

  // Handle price range selection
  const handlePriceRangeSelect = (range) => {
    setPriceRange({ min: range.min, max: range.max });
    onFilterChange({
      minPrice: range.min,
      maxPrice: range.max,
    });
  };

  // Handle custom price input
  const handleCustomPriceChange = (type, value) => {
    const newPriceRange = {
      ...priceRange,
      [type]: value ? parseInt(value) : '',
    };
    setPriceRange(newPriceRange);

    // Only update filters if both values are set
    if (newPriceRange.min !== '' && newPriceRange.max !== '') {
      onFilterChange({
        minPrice: newPriceRange.min,
        maxPrice: newPriceRange.max,
      });
    }
  };

  // Handle custom price apply
  const handleCustomPriceApply = () => {
    if (priceRange.min !== '' && priceRange.max !== '') {
      onFilterChange({
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
      });
    }
  };

  // Clear all filters
  const handleClearAll = () => {
    setPriceRange({ min: '', max: '' });
    onFilterChange({
      category: null,
      material: null,
      gemstone: null,
      minPrice: null,
      maxPrice: null,
    });
  };

  return (
    <div className="product-filters">
      {/* Categories Filter */}
      <div className="filter-section">
        <div className="filter-header" onClick={() => toggleSection('category')}>
          <h4 className="filter-title">Categories</h4>
          {expandedSections.category ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {expandedSections.category && (
          <div className="filter-options">
            {productCategories.map((category) => (
              <div
                key={category.id}
                className={`filter-option ${currentFilters.category === category.id ? 'selected' : ''}`}
                onClick={() => handleCategoryChange(category.id)}
              >
                <span className="option-icon">{category.icon}</span>
                <span className="option-label">{category.name}</span>
                <span className="option-count">({Math.floor(Math.random() * 50) + 10})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="filter-section">
        <div className="filter-header" onClick={() => toggleSection('price')}>
          <h4 className="filter-title">Price Range</h4>
          {expandedSections.price ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {expandedSections.price && (
          <div className="filter-options">
            {/* Quick price ranges */}
            {priceRanges.map((range, index) => (
              <div
                key={index}
                className={`filter-option ${currentFilters.minPrice == range.min && currentFilters.maxPrice == range.max ? 'selected' : ''}`}
                onClick={() => handlePriceRangeSelect(range)}
              >
                <span className="option-label">{range.label}</span>
              </div>
            ))}

            {/* Custom price range */}
            <div className="custom-price-range">
              <div className="price-inputs">
                <div className="price-input-group">
                  <label htmlFor="minPrice">Min</label>
                  <div className="price-input-wrapper">
                    <span className="currency-symbol">₹</span>
                    <input
                      type="number"
                      id="minPrice"
                      value={priceRange.min}
                      onChange={(e) => handleCustomPriceChange('min', e.target.value)}
                      placeholder="0"
                      min="0"
                      className="price-input"
                    />
                  </div>
                </div>
                <div className="price-input-group">
                  <label htmlFor="maxPrice">Max</label>
                  <div className="price-input-wrapper">
                    <span className="currency-symbol">₹</span>
                    <input
                      type="number"
                      id="maxPrice"
                      value={priceRange.max}
                      onChange={(e) => handleCustomPriceChange('max', e.target.value)}
                      placeholder="100000"
                      min="0"
                      className="price-input"
                    />
                  </div>
                </div>
              </div>
              <button
                className="apply-price-btn"
                onClick={handleCustomPriceApply}
                disabled={!priceRange.min || !priceRange.max}
              >
                Apply
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Material Filter */}
      <div className="filter-section">
        <div className="filter-header" onClick={() => toggleSection('material')}>
          <h4 className="filter-title">Material</h4>
          {expandedSections.material ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {expandedSections.material && (
          <div className="filter-options">
            {productMaterials.map((material) => (
              <div
                key={material.id}
                className={`filter-option ${currentFilters.material === material.id ? 'selected' : ''}`}
                onClick={() => handleMaterialChange(material.id)}
              >
                <span
                  className="material-color"
                  style={{ backgroundColor: material.color }}
                ></span>
                <span className="option-label">{material.name}</span>
                <span className="option-count">({Math.floor(Math.random() * 30) + 5})</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gemstone Filter */}
      <div className="filter-section">
        <div className="filter-header" onClick={() => toggleSection('gemstone')}>
          <h4 className="filter-title">Gemstone</h4>
          {expandedSections.gemstone ? <FiChevronUp /> : <FiChevronDown />}
        </div>
        {expandedSections.gemstone && (
          <div className="filter-options">
            {gemstones.map((gemstone) => (
              <div
                key={gemstone.id}
                className={`filter-option ${currentFilters.gemstone === gemstone.id ? 'selected' : ''}`}
                onClick={() => handleGemstoneChange(gemstone.id)}
              >
                <span className="option-label">{gemstone.name}</span>
                {gemstone.color !== 'N/A' && (
                  <span className="gemstone-color" style={{ color: '#666' }}>
                    {gemstone.color}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clear All Button */}
      <button className="clear-all-btn" onClick={handleClearAll}>
        Clear All Filters
      </button>

      {/* Styles */}
      <style jsx>{`
        .product-filters {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .filter-section {
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding-bottom: 1.5rem;
        }

        .filter-section:last-child {
          border-bottom: none;
        }

        .filter-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          margin-bottom: 1rem;
        }

        .filter-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: #1a237e;
          margin: 0;
        }

        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0.75rem;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .filter-option:hover {
          background: rgba(26, 35, 126, 0.05);
        }

        .filter-option.selected {
          background: rgba(26, 35, 126, 0.1);
          border-left: 3px solid #1a237e;
        }

        .option-icon {
          font-size: 1.2rem;
        }

        .option-label {
          flex: 1;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          color: #333;
        }

        .option-count {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          color: #666;
        }

        .material-color {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        .gemstone-color {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.8rem;
          font-style: italic;
        }

        /* Custom Price Range */
        .custom-price-range {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
        }

        .price-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .price-input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .price-input-group label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
          font-weight: 500;
        }

        .price-input-wrapper {
          display: flex;
          align-items: center;
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          overflow: hidden;
        }

        .currency-symbol {
          padding: 0.5rem 0.75rem;
          background: #f8f9fa;
          color: #666;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          border-right: 1px solid rgba(0, 0, 0, 0.1);
        }

        .price-input {
          flex: 1;
          padding: 0.5rem 0.75rem;
          border: none;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
          background: white;
        }

        .price-input:focus {
          outline: none;
        }

        .apply-price-btn {
          width: 100%;
          padding: 0.5rem;
          background: #1a237e;
          color: white;
          border: none;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 4px;
        }

        .apply-price-btn:hover:not(:disabled) {
          background: #0d1443;
        }

        .apply-price-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Clear All Button */
        .clear-all-btn {
          margin-top: 1rem;
          padding: 0.75rem;
          background: transparent;
          color: #1a237e;
          border: 2px solid #1a237e;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 0;
        }

        .clear-all-btn:hover {
          background: #1a237e;
          color: white;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .filter-title {
            font-size: 1.1rem;
          }

          .filter-option {
            padding: 0.4rem 0.6rem;
          }

          .price-inputs {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductFilters;
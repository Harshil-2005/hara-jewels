import React from 'react';
import { FiInfo } from 'react-icons/fi';

const ProductInfo = ({ product, selectedOptions, onOptionChange }) => {
  if (!product) return null;

  // Material options based on product
  const materialOptions = [
    { id: 'gold', label: 'Gold', description: 'Classic yellow gold' },
    { id: 'white-gold', label: 'White Gold', description: 'Modern white gold' },
    { id: 'rose-gold', label: 'Rose Gold', description: 'Elegant rose gold' },
    { id: 'platinum', label: 'Platinum', description: 'Premium platinum' },
    { id: 'silver', label: 'Silver', description: 'Sterling silver' },
  ].filter(mat => 
    product.material === mat.id || 
    product.customizationAvailable
  );

  // Karat options (for gold)
  const karatOptions = [
    { value: 10, label: '10K' },
    { value: 14, label: '14K' },
    { value: 18, label: '18K' },
    { value: 22, label: '22K' },
    { value: 24, label: '24K' },
  ];

  // Gemstone options
  const gemstoneOptions = [
    { id: 'diamond', label: 'Diamond', icon: '💎' },
    { id: 'ruby', label: 'Ruby', icon: '❤️' },
    { id: 'sapphire', label: 'Sapphire', icon: '💙' },
    { id: 'emerald', label: 'Emerald', icon: '💚' },
    { id: 'pearl', label: 'Pearl', icon: '⚪' },
    { id: 'none', label: 'No Gemstone', icon: '—' },
  ];

  // Ring size options (for rings)
  const ringSizeOptions = Array.from({ length: 16 }, (_, i) => i + 3); // US sizes 3-18

  // Engraving options
  const engravingOptions = [
    { id: 'none', label: 'No Engraving' },
    { id: 'initial', label: 'Initial' },
    { id: 'name', label: 'Full Name' },
    { id: 'date', label: 'Date' },
    { id: 'message', label: 'Custom Message' },
  ];

  const handleMaterialChange = (materialId) => {
    onOptionChange('material', materialId);
  };

  const handleKaratChange = (karat) => {
    onOptionChange('karat', karat);
  };

  const handleGemstoneChange = (gemstoneId) => {
    onOptionChange('gemstone', gemstoneId);
  };

  const handleRingSizeChange = (size) => {
    onOptionChange('ringSize', size);
  };

  const handleEngravingChange = (engravingType) => {
    onOptionChange('engraving', engravingType);
  };

  const handleEngravingTextChange = (e) => {
    onOptionChange('engravingText', e.target.value);
  };

  return (
    <div className="product-info">
      {/* Material Selection */}
      {materialOptions.length > 1 && (
        <div className="option-section">
          <div className="option-header">
            <h4 className="option-title">Select Material</h4>
            <button className="info-button" aria-label="Material information">
              <FiInfo />
            </button>
          </div>
          <div className="material-options">
            {materialOptions.map((material) => (
              <button
                key={material.id}
                className={`material-option ${selectedOptions.material === material.id ? 'selected' : ''}`}
                onClick={() => handleMaterialChange(material.id)}
                aria-label={`Select ${material.label}`}
              >
                <span className="material-label">{material.label}</span>
                <span className="material-description">{material.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Karat Selection (for gold) */}
      {(selectedOptions.material?.includes('gold') || product.material.includes('gold')) && (
        <div className="option-section">
          <div className="option-header">
            <h4 className="option-title">Select Karat</h4>
            <span className="option-subtitle">Purity of gold</span>
          </div>
          <div className="karat-options">
            {karatOptions.map((karat) => (
              <button
                key={karat.value}
                className={`karat-option ${selectedOptions.karat === karat.value ? 'selected' : ''}`}
                onClick={() => handleKaratChange(karat.value)}
                aria-label={`${karat.label} gold`}
              >
                {karat.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Gemstone Selection */}
      {product.gemstone !== 'none' && (
        <div className="option-section">
          <div className="option-header">
            <h4 className="option-title">Gemstone</h4>
            <span className="option-subtitle">
              {product.gemstone ? `Primary: ${product.gemstone.charAt(0).toUpperCase() + product.gemstone.slice(1)}` : 'Select gemstone'}
            </span>
          </div>
          <div className="gemstone-options">
            {gemstoneOptions.map((gemstone) => (
              <button
                key={gemstone.id}
                className={`gemstone-option ${selectedOptions.gemstone === gemstone.id ? 'selected' : ''}`}
                onClick={() => handleGemstoneChange(gemstone.id)}
                aria-label={`Select ${gemstone.label}`}
                disabled={product.gemstone && product.gemstone !== gemstone.id && !product.customizationAvailable}
              >
                <span className="gemstone-icon">{gemstone.icon}</span>
                <span className="gemstone-label">{gemstone.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ring Size (for rings) */}
      {product.category === 'rings' && (
        <div className="option-section">
          <div className="option-header">
            <h4 className="option-title">Ring Size</h4>
            <button className="size-guide-link">Size Guide</button>
          </div>
          <div className="ring-size-options">
            <div className="size-selector">
              <select
                value={selectedOptions.ringSize || ''}
                onChange={(e) => handleRingSizeChange(e.target.value)}
                className="size-select"
                aria-label="Select ring size"
              >
                <option value="">Select your size</option>
                {ringSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    US Size {size}
                  </option>
                ))}
              </select>
              {selectedOptions.ringSize && (
                <div className="size-hint">
                  Equivalent to UK size {selectedOptions.ringSize - 0.5}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Engraving Option */}
      {product.customizationAvailable && (
        <div className="option-section">
          <div className="option-header">
            <h4 className="option-title">Personalize with Engraving</h4>
            <span className="option-subtitle">Add a personal touch</span>
          </div>
          <div className="engraving-options">
            {engravingOptions.map((option) => (
              <button
                key={option.id}
                className={`engraving-option ${selectedOptions.engraving === option.id ? 'selected' : ''}`}
                onClick={() => handleEngravingChange(option.id)}
                aria-label={`Select ${option.label}`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Engraving Text Input */}
          {selectedOptions.engraving && selectedOptions.engraving !== 'none' && (
            <div className="engraving-text-input">
              <label htmlFor="engravingText">
                {selectedOptions.engraving === 'initial' && 'Enter initial'}
                {selectedOptions.engraving === 'name' && 'Enter full name'}
                {selectedOptions.engraving === 'date' && 'Enter date (DD/MM/YYYY)'}
                {selectedOptions.engraving === 'message' && 'Enter custom message'}
              </label>
              <input
                type="text"
                id="engravingText"
                value={selectedOptions.engravingText || ''}
                onChange={handleEngravingTextChange}
                placeholder="Enter text..."
                maxLength={selectedOptions.engraving === 'message' ? 50 : 20}
                className="engraving-input"
              />
              <div className="character-count">
                {selectedOptions.engravingText?.length || 0} / 
                {selectedOptions.engraving === 'message' ? 50 : 20} characters
              </div>
            </div>
          )}
        </div>
      )}

      {/* Product Specifications */}
      <div className="specifications-section">
        <h4 className="option-title">Specifications</h4>
        <div className="specifications-grid">
          <div className="spec-item">
            <span className="spec-label">Category</span>
            <span className="spec-value capitalize">{product.category}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Material</span>
            <span className="spec-value capitalize">{product.material.replace('-', ' ')}</span>
          </div>
          {product.karat && (
            <div className="spec-item">
              <span className="spec-label">Karat</span>
              <span className="spec-value">{product.karat}K</span>
            </div>
          )}
          {product.gemstone && product.gemstone !== 'none' && (
            <div className="spec-item">
              <span className="spec-label">Gemstone</span>
              <span className="spec-value capitalize">{product.gemstone}</span>
            </div>
          )}
          {product.weight && (
            <div className="spec-item">
              <span className="spec-label">Weight</span>
              <span className="spec-value">{product.weight}g</span>
            </div>
          )}
          {product.dimensions && (
            <div className="spec-item">
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">
                {product.dimensions.length} × {product.dimensions.width} × {product.dimensions.height} cm
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Styles */}
      <style jsx>{`
        .product-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .option-section {
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 8px;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .option-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .option-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          color: #1a237e;
          margin: 0;
        }

        .option-subtitle {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
        }

        .info-button {
          background: none;
          border: none;
          color: #666;
          font-size: 1.1rem;
          cursor: pointer;
          padding: 0.25rem;
          transition: color 0.3s ease;
        }

        .info-button:hover {
          color: #1a237e;
        }

        /* Material Options */
        .material-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 0.75rem;
        }

        .material-option {
          padding: 1rem;
          background: white;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .material-option:hover {
          border-color: #1a237e;
        }

        .material-option.selected {
          background: rgba(26, 35, 126, 0.1);
          border-color: #1a237e;
          color: #1a237e;
        }

        .material-label {
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .material-description {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
        }

        /* Karat Options */
        .karat-options {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .karat-option {
          padding: 0.5rem 1rem;
          background: white;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 20px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .karat-option:hover {
          border-color: #1a237e;
        }

        .karat-option.selected {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
        }

        /* Gemstone Options */
        .gemstone-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          gap: 0.75rem;
        }

        .gemstone-option {
          padding: 1rem;
          background: white;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .gemstone-option:hover:not(:disabled) {
          border-color: #1a237e;
        }

        .gemstone-option.selected {
          background: rgba(26, 35, 126, 0.1);
          border-color: #1a237e;
        }

        .gemstone-option:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .gemstone-icon {
          font-size: 1.5rem;
        }

        .gemstone-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
        }

        /* Ring Size */
        .size-guide-link {
          background: none;
          border: none;
          color: #1a237e;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          text-decoration: underline;
          cursor: pointer;
          padding: 0;
        }

        .size-select {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #333;
          background: white;
          cursor: pointer;
          transition: border-color 0.3s ease;
        }

        .size-select:focus {
          outline: none;
          border-color: #1a237e;
        }

        .size-hint {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
          margin-top: 0.5rem;
        }

        /* Engraving Options */
        .engraving-options {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .engraving-option {
          padding: 0.5rem 1rem;
          background: white;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 20px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .engraving-option:hover {
          border-color: #1a237e;
        }

        .engraving-option.selected {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
        }

        .engraving-text-input {
          margin-top: 1rem;
        }

        .engraving-text-input label {
          display: block;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          margin-bottom: 0.5rem;
        }

        .engraving-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          color: #333;
          transition: border-color 0.3s ease;
        }

        .engraving-input:focus {
          outline: none;
          border-color: #1a237e;
        }

        .character-count {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.85rem;
          color: #666;
          text-align: right;
          margin-top: 0.25rem;
        }

        /* Specifications */
        .specifications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .spec-item {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem;
          background: white;
          border-radius: 4px;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .spec-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          font-weight: 500;
        }

        .spec-value {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
          font-weight: 600;
        }

        .capitalize {
          text-transform: capitalize;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .option-section {
            padding: 1rem;
          }

          .material-options,
          .gemstone-options {
            grid-template-columns: repeat(2, 1fr);
          }

          .specifications-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .material-options,
          .gemstone-options {
            grid-template-columns: 1fr;
          }

          .engraving-options {
            flex-direction: column;
            align-items: stretch;
          }

          .engraving-option {
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductInfo;
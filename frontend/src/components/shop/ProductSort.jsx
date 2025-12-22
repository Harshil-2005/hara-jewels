import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { sortOptions } from '../../services/productService';

const ProductSort = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Find current sort label
  const currentSortOption = sortOptions.find(option => option.id === currentSort) || sortOptions[0];

  const handleSortChange = (sortId) => {
    onSortChange(sortId);
    setIsOpen(false);
  };

  return (
    <div className="product-sort">
      <div className="sort-container">
        <span className="sort-label">Sort by:</span>
        
        <div className="sort-dropdown">
          <button 
            className="sort-button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
          >
            <span className="sort-button-text">{currentSortOption.label}</span>
            <FiChevronDown className={`sort-icon ${isOpen ? 'open' : ''}`} />
          </button>

          {isOpen && (
            <div className="sort-dropdown-menu">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  className={`sort-option ${currentSort === option.id ? 'selected' : ''}`}
                  onClick={() => handleSortChange(option.id)}
                >
                  {option.label}
                  {currentSort === option.id && (
                    <span className="checkmark">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div className="dropdown-overlay" onClick={() => setIsOpen(false)} />
      )}

      {/* Styles */}
      <style jsx>{`
        .product-sort {
          position: relative;
        }

        .sort-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .sort-label {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          white-space: nowrap;
        }

        .sort-dropdown {
          position: relative;
          z-index: 10;
        }

        .sort-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 180px;
          justify-content: space-between;
        }

        .sort-button:hover {
          border-color: #1a237e;
          color: #1a237e;
        }

        .sort-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(26, 35, 126, 0.1);
        }

        .sort-button-text {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .sort-icon {
          font-size: 1.1rem;
          transition: transform 0.3s ease;
        }

        .sort-icon.open {
          transform: rotate(180deg);
        }

        .sort-dropdown-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
          margin-top: 0.25rem;
          z-index: 100;
          max-height: 300px;
          overflow-y: auto;
        }

        .sort-option {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          padding: 0.75rem 1rem;
          background: none;
          border: none;
          text-align: left;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
          cursor: pointer;
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .sort-option:last-child {
          border-bottom: none;
        }

        .sort-option:hover {
          background: rgba(26, 35, 126, 0.05);
          color: #1a237e;
        }

        .sort-option.selected {
          background: rgba(26, 35, 126, 0.1);
          color: #1a237e;
          font-weight: 500;
        }

        .checkmark {
          color: #1a237e;
          font-weight: bold;
        }

        .dropdown-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 9;
        }

        /* Mobile specific styles */
        @media (max-width: 768px) {
          .sort-container {
            width: 100%;
          }

          .sort-button {
            flex: 1;
            min-width: 0;
          }

          .sort-dropdown-menu {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .sort-container {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }

          .sort-button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductSort;
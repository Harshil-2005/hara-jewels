import React from 'react';
import { FiChevronLeft, FiChevronRight, FiChevronsLeft, FiChevronsRight } from 'react-icons/fi';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Don't render if there's only one page
  if (totalPages <= 1) return null;

  // Calculate page numbers to show
  const getPageNumbers = () => {
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  const pageNumbers = getPageNumbers();

  const handlePageClick = (page) => {
    if (page === '...' || page === currentPage) return;
    onPageChange(page);
  };

  const goToFirstPage = () => {
    if (currentPage !== 1) onPageChange(1);
  };

  const goToLastPage = () => {
    if (currentPage !== totalPages) onPageChange(totalPages);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="pagination">
      <div className="pagination-container">
        {/* First Page Button */}
        <button
          className="pagination-button first-page"
          onClick={goToFirstPage}
          disabled={currentPage === 1}
          aria-label="First page"
        >
          <FiChevronsLeft />
        </button>

        {/* Previous Page Button */}
        <button
          className="pagination-button prev-page"
          onClick={goToPrevPage}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <FiChevronLeft />
        </button>

        {/* Page Numbers */}
        <div className="page-numbers">
          {pageNumbers.map((page, index) => (
            <button
              key={index}
              className={`page-number ${page === currentPage ? 'active' : ''} ${page === '...' ? 'ellipsis' : ''}`}
              onClick={() => handlePageClick(page)}
              disabled={page === '...' || page === currentPage}
              aria-label={page === '...' ? 'More pages' : `Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Next Page Button */}
        <button
          className="pagination-button next-page"
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <FiChevronRight />
        </button>

        {/* Last Page Button */}
        <button
          className="pagination-button last-page"
          onClick={goToLastPage}
          disabled={currentPage === totalPages}
          aria-label="Last page"
        >
          <FiChevronsRight />
        </button>
      </div>

      {/* Page Info */}
      <div className="page-info">
        Page {currentPage} of {totalPages}
      </div>

      {/* Styles */}
      <style jsx>{`
        .pagination {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          padding: 2rem 0;
        }

        .pagination-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .pagination-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: #333;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 4px;
        }

        .pagination-button:hover:not(:disabled) {
          background: rgba(26, 35, 126, 0.05);
          border-color: #1a237e;
          color: #1a237e;
        }

        .pagination-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .pagination-button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(26, 35, 126, 0.1);
        }

        .page-numbers {
          display: flex;
          gap: 0.5rem;
        }

        .page-number {
          min-width: 40px;
          height: 40px;
          background: white;
          border: 1px solid rgba(0, 0, 0, 0.1);
          color: #333;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 4px;
        }

        .page-number:hover:not(:disabled) {
          background: rgba(26, 35, 126, 0.05);
          border-color: #1a237e;
          color: #1a237e;
        }

        .page-number.active {
          background: #1a237e;
          color: white;
          border-color: #1a237e;
          font-weight: 600;
        }

        .page-number.ellipsis {
          cursor: default;
          pointer-events: none;
          background: transparent;
          border: none;
          min-width: 20px;
        }

        .page-number:disabled {
          cursor: default;
        }

        .page-number:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(26, 35, 126, 0.1);
        }

        .page-info {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #666;
          text-align: center;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .pagination-container {
            flex-wrap: wrap;
            justify-content: center;
          }

          .page-numbers {
            order: 1;
            width: 100%;
            justify-content: center;
            margin: 1rem 0;
          }

          .pagination-button.first-page,
          .pagination-button.last-page {
            display: none;
          }

          .page-number {
            min-width: 35px;
            height: 35px;
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .page-numbers {
            gap: 0.25rem;
          }

          .page-number {
            min-width: 30px;
            height: 30px;
            font-size: 0.85rem;
          }

          .pagination-button {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>
    </div>
  );
};

export default Pagination;
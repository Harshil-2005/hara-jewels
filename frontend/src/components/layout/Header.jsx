import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiHeart, FiSearch, FiMenu, FiX } from 'react-icons/fi';
import { MdDiamond } from 'react-icons/md';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  // Navigation links
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/custom-design', label: 'Custom Design' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/" className="logo-link">
              <MdDiamond className="logo-icon" />
              <span className="logo-text">
                <span className="logo-main">Hara</span>
                <span className="logo-sub">Jewels</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.path} className="nav-item">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search diamonds, gold, rings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <FiSearch />
              </button>
            </form>

            {/* Action Icons */}
            <div className="action-icons">
              <Link to="/wishlist" className="action-icon" title="Wishlist">
                <FiHeart />
                <span className="icon-badge">0</span>
              </Link>

              <Link to="/cart" className="action-icon" title="Cart">
                <FiShoppingCart />
                {itemCount > 0 && (
                  <span className="icon-badge cart-badge">{itemCount}</span>
                )}
              </Link>

              <div className="user-dropdown">
                <button className="action-icon" title="Account">
                  <FiUser />
                </button>
                <div className="dropdown-menu">
                  {isAuthenticated ? (
                    <>
                      <div className="dropdown-header">
                        <p className="user-name">Hello, {user?.name}</p>
                        <p className="user-email">{user?.email}</p>
                      </div>
                      <Link to="/profile" className="dropdown-item">
                        My Profile
                      </Link>
                      <Link to="/orders" className="dropdown-item">
                        My Orders
                      </Link>
                      <Link to="/wishlist" className="dropdown-item">
                        My Wishlist
                      </Link>
                      <button onClick={handleLogout} className="dropdown-item">
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login" className="dropdown-item">
                        Login
                      </Link>
                      <Link to="/register" className="dropdown-item">
                        Register
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-search">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                <FiSearch />
              </button>
            </form>
          </div>

          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.path} className="mobile-nav-item">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? 'active' : ''}`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            
            {/* Mobile User Links */}
            <div className="mobile-user-links">
              {isAuthenticated ? (
                <>
                  <li className="mobile-nav-item">
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                      My Profile
                    </Link>
                  </li>
                  <li className="mobile-nav-item">
                    <Link to="/orders" onClick={() => setIsMenuOpen(false)}>
                      My Orders
                    </Link>
                  </li>
                  <li className="mobile-nav-item">
                    <button onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="mobile-nav-item">
                    <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                      Login
                    </Link>
                  </li>
                  <li className="mobile-nav-item">
                    <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                      Register
                    </Link>
                  </li>
                </>
              )}
            </div>
          </ul>
        </div>
      </div>

      {/* Header Styles */}
      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(26, 35, 126, 0.1);
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .header.scrolled {
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .header-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          height: 70px;
        }

        /* Logo */
        .logo-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .logo-icon {
          font-size: 2rem;
          color: #1a237e;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .logo-main {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #1a237e;
          letter-spacing: 1px;
        }

        .logo-sub {
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #d4af37;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        /* Desktop Navigation */
        .desktop-nav {
          flex: 1;
          max-width: 500px;
          margin: 0 2rem;
        }

        .nav-list {
          display: flex;
          list-style: none;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          font-family: 'Montserrat', sans-serif;
          font-weight: 500;
          font-size: 0.95rem;
          color: #333;
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 0.5rem 0;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #1a237e;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: #d4af37;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        /* Header Actions */
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        /* Search Form */
        .search-form {
          position: relative;
          width: 250px;
        }

        .search-input {
          width: 100%;
          padding: 0.5rem 2.5rem 0.5rem 1rem;
          border: 1px solid rgba(26, 35, 126, 0.2);
          background: rgba(26, 35, 126, 0.02);
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          color: #333;
          border-radius: 0;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #d4af37;
          background: white;
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1);
        }

        .search-button {
          position: absolute;
          right: 0;
          top: 0;
          height: 100%;
          padding: 0 1rem;
          background: transparent;
          border: none;
          color: #1a237e;
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .search-button:hover {
          color: #d4af37;
        }

        /* Action Icons */
        .action-icons {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .action-icon {
          position: relative;
          background: none;
          border: none;
          color: #1a237e;
          font-size: 1.3rem;
          cursor: pointer;
          padding: 0.5rem;
          transition: color 0.3s ease;
          text-decoration: none;
        }

        .action-icon:hover {
          color: #d4af37;
        }

        .icon-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #d4af37;
          color: #1a237e;
          font-size: 0.7rem;
          font-weight: 600;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-badge {
          background: #1a237e;
          color: white;
        }

        /* User Dropdown */
        .user-dropdown {
          position: relative;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          width: 200px;
          background: white;
          border: 1px solid rgba(26, 35, 126, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          opacity: 0;
          visibility: hidden;
          transform: translateY(10px);
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .user-dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-header {
          padding: 1rem;
          border-bottom: 1px solid rgba(26, 35, 126, 0.1);
        }

        .user-name {
          font-weight: 600;
          color: #1a237e;
          margin: 0 0 0.25rem 0;
        }

        .user-email {
          font-size: 0.9rem;
          color: #666;
          margin: 0;
        }

        .dropdown-item {
          display: block;
          padding: 0.75rem 1rem;
          color: #333;
          text-decoration: none;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dropdown-item:hover {
          background: rgba(26, 35, 126, 0.05);
          color: #1a237e;
        }

        /* Mobile Menu Toggle */
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: #1a237e;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 0.5rem;
        }

        /* Mobile Navigation */
        .mobile-nav {
          position: fixed;
          top: 70px;
          left: 0;
          right: 0;
          bottom: 0;
          background: white;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          overflow-y: auto;
          z-index: 999;
        }

        .mobile-nav.open {
          transform: translateX(0);
        }

        .mobile-search {
          padding: 1rem;
          border-bottom: 1px solid rgba(26, 35, 126, 0.1);
        }

        .mobile-nav-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .mobile-nav-item {
          border-bottom: 1px solid rgba(26, 35, 126, 0.1);
        }

        .mobile-nav-link,
        .mobile-nav-item a,
        .mobile-nav-item button {
          display: block;
          padding: 1rem;
          color: #333;
          text-decoration: none;
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mobile-nav-link:hover,
        .mobile-nav-link.active,
        .mobile-nav-item a:hover,
        .mobile-nav-item button:hover {
          background: rgba(26, 35, 126, 0.05);
          color: #1a237e;
        }

        .mobile-user-links {
          margin-top: 1rem;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none;
          }

          .search-form {
            width: 200px;
          }

          .menu-toggle {
            display: block;
          }
        }

        @media (max-width: 768px) {
          .header-content {
            height: 60px;
          }

          .logo-main {
            font-size: 1.5rem;
          }

          .logo-icon {
            font-size: 1.5rem;
          }

          .search-form {
            display: none;
          }

          .mobile-search .search-form {
            display: block;
          }

          .mobile-nav {
            top: 60px;
          }
        }

        @media (max-width: 480px) {
          .action-icons .action-icon:nth-child(1),
          .action-icons .action-icon:nth-child(2) {
            display: none;
          }

          .logo-sub {
            font-size: 0.8rem;
            letter-spacing: 2px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
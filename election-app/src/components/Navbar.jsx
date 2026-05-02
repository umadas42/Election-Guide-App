import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Menu, X, Vote } from 'lucide-react';

/**
 * Navbar Component
 * Features:
 * - Responsive mobile menu (hamburger)
 * - Dark/Light theme toggle
 * - Active link highlighting based on current route
 */
function Navbar() {
  const location = useLocation();
  
  /* --- State --- */
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* --- Effects --- */
  // Handles theme switching by adding/removing data-theme attribute on root element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [isDarkMode]);

  // Closes the mobile menu whenever the user navigates to a new page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  /* --- Handlers --- */
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  return (
    <nav className="navbar">
      {/* Brand Logo */}
      <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>
        <Vote size={32} />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontSize: '1.4rem' }}>Election</span>
          <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Guide India</span>
        </div>
      </Link>
      
      {/* Navigation Links - Includes mobile-open class when menu is active */}
      <div className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`}>
        <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
        <Link to="/process" className={`nav-link ${location.pathname === '/process' ? 'active' : ''}`}>Process</Link>
        <Link to="/resources" className={`nav-link ${location.pathname === '/resources' ? 'active' : ''}`}>Resources</Link>
        <Link to="/faq" className={`nav-link ${location.pathname === '/faq' ? 'active' : ''}`}>FAQ</Link>
      </div>

      <div className="nav-actions">
        {/* Theme Toggle Button */}
        <button 
          className="theme-toggle" 
          onClick={toggleTheme}
          aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Mobile Menu Toggle (Hamburger) */}
        <button 
          className="mobile-menu-toggle" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;



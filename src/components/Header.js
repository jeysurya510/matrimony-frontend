import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import routing hooks
import { motion } from 'framer-motion'; // Import animation component
import './Header.css'; // Import component-specific CSS

const Header = () => {
  // State for scroll effect
  const [isScrolled, setIsScrolled] = useState(false);
  // State for mobile menu toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Get current location for active link styling
  const location = useLocation();

  // Effect for scroll detection
  useEffect(() => {
    const handleScroll = () => {
      // Set scrolled state based on scroll position
      setIsScrolled(window.scrollY > 50);
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    // Cleanup: remove event listener
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty dependency array = run once on mount

  // Navigation items data
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Couple', path: '/couple' },
    { name: 'Story', path: '/story' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'RSVP', path: '/rsvp' }
  ];

  return (
    // Animated header with scroll effect
    <motion.header
      initial={{ y: -100 }} // Start above viewport
      animate={{ y: 0 }} // Animate to normal position
      transition={{ type: 'spring', stiffness: 100 }} // Spring animation
      className={`header ${isScrolled ? 'scrolled' : ''}`} // Conditional class
    >
      <div className="container">
        <nav className="navbar">
          {/* Logo with hover animation */}
          <motion.div
            className="logo"
            whileHover={{ scale: 1.05 }} // Scale up on hover
            whileTap={{ scale: 0.95 }} // Scale down on click
          >
            <Link to="/">Matrimo</Link> {/* Link to home page */}
          </motion.div>
          
          {/* Navigation links */}
          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            {navItems.map((item, index) => (
              <motion.li 
                key={item.name} // Unique key for each item
                initial={{ opacity: 0, y: -20 }} // Start invisible and above
                animate={{ opacity: 1, y: 0 }} // Fade and slide in
                transition={{ delay: index * 0.1 }} // Stagger animation
              >
                <Link 
                  to={item.path}
                  className={location.pathname === item.path ? 'active' : ''} // Active link styling
                  onClick={() => setIsMobileMenuOpen(false)} // Close mobile menu on click
                >
                  {item.name}
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Mobile menu toggle button */}
          <motion.div 
            className={`menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} // Toggle menu
            whileTap={{ scale: 0.9 }} // Scale down on tap
          >
            {/* Hamburger icon bars */}
            <span></span>
            <span></span>
            <span></span>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
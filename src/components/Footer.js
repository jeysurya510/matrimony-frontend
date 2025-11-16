import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for navigation
import { motion } from 'framer-motion'; // Import animation library
import './Footer.css'; // Import component-specific CSS

const Footer = () => {
  // Get current year for copyright
  const currentYear = new Date().getFullYear();

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 }, // Start invisible
    visible: {
      opacity: 1, // Fade in
      transition: {
        staggerChildren: 0.2 // Stagger child animations by 0.2s
      }
    }
  };

  // Individual item animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Start invisible and slightly below
    visible: {
      opacity: 1, // Fade in
      y: 0, // Move to normal position
      transition: {
        duration: 0.6, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  return (
    // Footer with scroll-triggered animation
    <motion.footer
      initial="hidden" // Start with hidden state
      whileInView="visible" // Animate when in viewport
      viewport={{ once: true }} // Animate only once
      variants={containerVariants} // Apply container animations
    >
      <div className="container">
        {/* Footer content columns */}
        <div className="footer-content">
          {/* Brand/Info column */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3>Matrimo</h3>
            <p>A beautiful wedding theme for the perfect beginning of your forever journey.</p>
            {/* Social media links */}
            <ul className="social-links">
              <li>
                <motion.a href="#" whileHover={{ scale: 1.2 }}> {/* Scale on hover */}
                  <i className="fab fa-facebook-f"></i>
                </motion.a>
              </li>
              <li>
                <motion.a href="#" whileHover={{ scale: 1.2 }}>
                  <i className="fab fa-twitter"></i>
                </motion.a>
              </li>
              <li>
                <motion.a href="#" whileHover={{ scale: 1.2 }}>
                  <i className="fab fa-instagram"></i>
                </motion.a>
              </li>
              <li>
                <motion.a href="#" whileHover={{ scale: 1.2 }}>
                  <i className="fab fa-pinterest"></i>
                </motion.a>
              </li>
            </ul>
          </motion.div>
          
          {/* Contact information column */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3>Contact Us</h3>
            <p><i className="fas fa-map-marker-alt"></i> 2/76A,nagari,Thiruvadanai,Ramanathapuram</p>
            <p><i className="fas fa-phone"></i> +91000000000</p>
            <p><i className="fas fa-envelope"></i> jey0000@gmail.com</p>
          </motion.div>
          
          {/* Quick links column */}
          <motion.div className="footer-column" variants={itemVariants}>
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/couple">Couple</Link></li>
              <li><Link to="/story">Story</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/rsvp">RSVP</Link></li>
            </ul>
          </motion.div>
        </div>
        
        {/* Copyright section */}
        <motion.div 
          className="copyright"
          variants={itemVariants} // Apply same item animations
        >
          <p>&copy; {currentYear} Matrimo Wedding Theme. All Rights Reserved.</p>
          <p>Developed by jeysurya</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
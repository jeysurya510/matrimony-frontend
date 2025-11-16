import React from 'react';
import { motion } from 'framer-motion'; // Import animation library
import './Loading.css'; // Import component-specific CSS

const Loading = () => {
  return (
    // Loading screen container
    <motion.div 
      className="loading"
      initial={{ opacity: 0 }} // Start completely transparent
      animate={{ opacity: 1 }} // Fade in to full opacity
      exit={{ opacity: 0 }} // Fade out when exiting
    >
      {/* Animated logo */}
      <motion.div
        className="loading-logo"
        initial={{ scale: 0 }} // Start scaled down to 0
        animate={{ scale: 1 }} // Scale up to normal size
        transition={{ delay: 0.2, type: "spring", stiffness: 120 }} // Spring animation with delay
      >
        Matrimo
      </motion.div>
      
      {/* Loading progress bar */}
      <motion.div
        className="loading-bar"
        initial={{ width: 0 }} // Start with 0 width
        animate={{ width: 200 }} // Animate to 200px width
        transition={{ delay: 0.5, duration: 1 }} // 1-second animation with delay
      />
      
      {/* Loading text */}
      <motion.p
        className="loading-text"
        initial={{ opacity: 0 }} // Start invisible
        animate={{ opacity: 1 }} // Fade in
        transition={{ delay: 1 }} // Appear after 1 second
      >
        Loading our special day...
      </motion.p>
    </motion.div>
  );
};

export default Loading;
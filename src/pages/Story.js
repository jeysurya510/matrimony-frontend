import React from 'react';
import { motion } from 'framer-motion'; // Import animation library
import { Link } from 'react-router-dom'; // Import Link for navigation
import './Story.css'; // Import component-specific CSS

const Story = () => {
  // Animation variants for container
  const containerVariants = {
    hidden: { opacity: 0 }, // Start invisible
    visible: {
      opacity: 1, // Fade in
      transition: {
        staggerChildren: 0.3 // Stagger child animations by 0.3s
      }
    }
  };

  // Animation for image - slides in from left
  const imageVariants = {
    hidden: { opacity: 0, x: -50 }, // Start invisible and left of position
    visible: {
      opacity: 1, // Fade in
      x: 0, // Slide to normal position
      transition: {
        duration: 0.8, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  // Animation for content - slides in from right
  const contentVariants = {
    hidden: { opacity: 0, x: 50 }, // Start invisible and right of position
    visible: {
      opacity: 1, // Fade in
      x: 0, // Slide to normal position
      transition: {
        duration: 0.8, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  return (
    <section className="page-section story-page">
      <div className="container">
        <div className="section-title">
          <h2>Our Love Story</h2>
          <p>From the first hello to forever together</p>
        </div>
        
        {/* Main story container with staggered animations */}
        <motion.div 
          className="story-container"
          variants={containerVariants} // Apply container animation variants
          initial="hidden" // Start with hidden state
          animate="visible" // Animate to visible state
        >
          {/* Animated story image */}
          <motion.div className="story-img" variants={imageVariants}>
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80" alt="Our Story" />
          </motion.div>
          
          {/* Animated story content */}
          <motion.div className="story-content" variants={contentVariants}>
            <h3>How We Met</h3>
            <p>It was a rainy afternoon in the fall of 2018 when our paths crossed at a local coffee shop. Sarah was studying for her finals, and Michael was waiting out the storm. A spilled latte and an apologetic smile later, we started talking and never stopped.</p>
            <p>Our first date was at the city park, where we talked for hours about our dreams, families, and favorite books. We quickly realized we had found something special in each other.</p>
            <p>After three wonderful years of growing together, exploring new places, and supporting each other's dreams, Michael proposed during a sunset picnic at our favorite spot by the lake. Of course, Sarah said yes!</p>
            
            {/* Animated button to gallery */}
            <motion.div
              whileHover={{ scale: 1.05 }} // Scale up on hover
              whileTap={{ scale: 0.95 }} // Scale down on click
            >
              <Link to="/gallery" className="btn">View Our Gallery</Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
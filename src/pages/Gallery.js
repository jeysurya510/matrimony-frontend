import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Import animation components
import './Gallery.css'; // Import component-specific CSS

const Gallery = () => {
  // State to track selected image for modal
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery images array
  const galleryImages = [
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80',
    'https://www.bloomsbythebox.com/blog/wp-content/uploads/2019/07/Martha-Stewart-Photography-Jacqueline-Campbell-1040x675.jpg',
    'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
  ];

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 }, // Start invisible
    visible: {
      opacity: 1, // Fade in
      transition: {
        staggerChildren: 0.1 // Stagger child animations by 0.1s
      }
    }
  };

  // Individual gallery item animation
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 }, // Start invisible and scaled down
    visible: {
      opacity: 1, // Fade in
      scale: 1, // Scale to normal size
      transition: {
        duration: 0.5, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  return (
    <section className="page-section gallery-page">
      <div className="container">
        <div className="section-title">
          <h2>Our Gallery</h2>
          <p>Special moments from our journey together</p>
        </div>
        
        {/* Gallery grid with staggered animations */}
        <motion.div 
          className="gallery-container"
          variants={containerVariants} // Apply container animations
          initial="hidden" // Start state
          animate="visible" // End state
        >
          {galleryImages.map((image, index) => (
            <motion.div 
              key={index} // Use index as key
              className="gallery-item"
              variants={itemVariants} // Apply item animations
              whileHover={{ scale: 1.05 }} // Scale up on hover
              onClick={() => setSelectedImage(image)} // Set selected image on click
            >
              <img src={image} alt={`Gallery ${index + 1}`} />
              {/* Overlay with zoom icon */}
              <div className="gallery-overlay">
                <i className="fas fa-search-plus"></i>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal for enlarged image view */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="gallery-modal"
            initial={{ opacity: 0 }} // Start invisible
            animate={{ opacity: 1 }} // Fade in
            exit={{ opacity: 0 }} // Fade out on exit
            onClick={() => setSelectedImage(null)} // Close modal on background click
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.8 }} // Start scaled down
              animate={{ scale: 1 }} // Scale to normal
              exit={{ scale: 0.8 }} // Scale down on exit
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
            >
              <img src={selectedImage} alt="Selected" />
              {/* Close button */}
              <button 
                className="close-modal"
                onClick={() => setSelectedImage(null)} // Close modal
              >
                <i className="fas fa-times"></i>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
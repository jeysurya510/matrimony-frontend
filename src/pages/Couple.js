import React from 'react';
import { motion } from 'framer-motion'; // Import animation
import './Couple.css'; // Import CSS

const Couple = () => {
  // Couple data array
  const coupleData = [
    {
      name: 'Sarah Johnson',
      description: 'The beautiful bride who stole my heart with her smile and kindness.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80'
    },
    {
      name: 'Michael Smith',
      description: 'The lucky groom who found his perfect match and best friend.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
    }
  ];

  // Container animation variants
  const containerVariants = {
    hidden: { opacity: 0 }, // Start invisible
    visible: {
      opacity: 1, // Fade in
      transition: {
        staggerChildren: 0.3 // Stagger child animations
      }
    }
  };

  // Item animation variants
  const itemVariants = {
    hidden: { opacity: 0, y: 50 }, // Start invisible and lower
    visible: {
      opacity: 1, // Fade in
      y: 0, // Move to normal position
      transition: {
        duration: 0.8, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  return (
    <section className="page-section couple-page">
      <div className="container">
        <div className="section-title">
          <h2>The Happy Couple</h2>
          <p>Two hearts, one soul, forever together</p>
        </div>
        
        {/* Animated couple container */}
        <motion.div 
          className="couple-container"
          variants={containerVariants} // Container animations
          initial="hidden" // Start state
          animate="visible" // End state
        >
          {coupleData.map((person, index) => (
            <motion.div 
              key={person.name} // Unique key
              className="couple"
              variants={itemVariants} // Item animations
            >
              {/* Animated image with hover effect */}
              <motion.div 
                className="couple-img"
                whileHover={{ scale: 1.05 }} // Scale on hover
                transition={{ type: "spring", stiffness: 300 }} // Spring animation
              >
                <img src={person.image} alt={person.name} />
                {/* Overlay on hover */}
                <div className="couple-overlay">
                  <span>{index === 0 ? 'Bride' : 'Groom'}</span> {/* Dynamic text */}
                </div>
              </motion.div>
              <h3>{person.name}</h3>
              <p>{person.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Couple;
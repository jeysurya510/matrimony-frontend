import React from 'react';
import { motion } from 'framer-motion'; // Import animation library
import './Events.css'; // Import component-specific CSS

const Events = () => {
  // Events data array
  const eventsData = [
    {
      title: 'Engagement Party',
      date: 'August 20, 2023',
      location: 'Garden Pavilion',
      description: 'Join us for an intimate gathering to celebrate our engagement with close friends and family.',
      image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80'
    },
    {
      title: 'Wedding Ceremony',
      date: 'October 15, 2023',
      location: "St. Mary's Church",
      description: 'Our sacred ceremony where we\'ll exchange vows and become husband and wife.',
      image: 'https://www.deutschland.de/sites/default/files/styles/image_container/public/media/image/germany-wedding-marriage-couples-fashion.jpg?itok=yu3bGm17'
    },
    {
      title: 'Reception',
      date: 'October 15, 2023',
      location: 'Grand Ballroom',
      description: "Let's celebrate with dinner, dancing, and creating beautiful memories together.",
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80'
    }
  ];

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

  // Individual event item animation
  const itemVariants = {
    hidden: { opacity: 0, y: 50 }, // Start invisible and below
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
    <section className="page-section events-page">
      <div className="container">
        <div className="section-title">
          <h2>Wedding Events</h2>
          <p>Join us in celebrating our special day</p>
        </div>
        
        {/* Events container with staggered animations */}
        <motion.div 
          className="events-container"
          variants={containerVariants} // Apply container animations
          initial="hidden" // Start state
          animate="visible" // End state
        >
          {eventsData.map((event, index) => (
            <motion.div 
              key={event.title} // Unique key for each event
              className="event"
              variants={itemVariants} // Apply item animations
              whileHover={{ y: -10 }} // Lift up on hover
              transition={{ type: "spring", stiffness: 300 }} // Spring animation
            >
              {/* Event image with overlay */}
              <div className="event-img">
                <img src={event.image} alt={event.title} />
                <div className="event-overlay">
                  <span>View Details</span>
                </div>
              </div>
              {/* Event content */}
              <div className="event-content">
                <h3>{event.title}</h3>
                <p><i className="far fa-calendar"></i> {event.date}</p>
                <p><i className="fas fa-map-marker-alt"></i> {event.location}</p>
                <p>{event.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Events;
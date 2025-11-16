import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // ✅ Added AnimatePresence import
import './Rsvp.css'; // Import component-specific CSS

const Rsvp = () => {
  // State for form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: '',
    attendance: '',
    message: ''
  });

  // State for form submission success
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData, // Spread existing data
      [e.target.name]: e.target.value // Update changed field
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    // Here you would typically send the data to your backend
    console.log('RSVP Data:', formData);
    setIsSubmitted(true); // Show success message
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        guests: '',
        attendance: '',
        message: ''
      });
    }, 3000);
  };

  // Form animation variants
  const formVariants = {
    hidden: { opacity: 0, y: 50 }, // Start invisible and below
    visible: {
      opacity: 1, // Fade in
      y: 0, // Move to normal position
      transition: {
        duration: 0.8, // Animation duration
        ease: "easeOut" // Smooth easing
      }
    }
  };

  // Success message animation variants
  const successVariants = {
    hidden: { opacity: 0, scale: 0.8 }, // Start invisible and scaled down
    visible: {
      opacity: 1, // Fade in
      scale: 1, // Scale to normal
      transition: {
        type: "spring", // Spring animation
        stiffness: 200 // Spring stiffness
      }
    }
  };

  return (
    <section className="page-section rsvp-page">
      <div className="rsvp-background"></div>
      <div className="container">
        <div className="section-title">
          <h2>RSVP</h2>
          <p>Please let us know if you can make it to our special day</p>
        </div>

        {/* Animate between form and success message */}
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            // RSVP Form
            <motion.form 
              className="rsvp-form"
              variants={formVariants} // Apply form animations
              initial="hidden" // Start state
              animate="visible" // End state
              exit="hidden" // Exit state
              onSubmit={handleSubmit} // Form submission handler
            >
              <div className="form-group">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Your Name" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Your Email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="number" 
                  className="form-control" 
                  placeholder="Number of Guests" 
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  min="1"
                  required 
                />
              </div>
              <div className="form-group">
                <select 
                  className="form-control" 
                  name="attendance"
                  value={formData.attendance}
                  onChange={handleChange}
                  required
                >
                  <option value="">Will you attend?</option>
                  <option value="yes">Yes, I'll be there</option>
                  <option value="no">Sorry, I can't make it</option>
                </select>
              </div>
              <div className="form-group">
                <textarea 
                  className="form-control" 
                  rows="4" 
                  placeholder="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="btn"
                whileHover={{ scale: 1.05 }} // Scale up on hover
                whileTap={{ scale: 0.95 }} // Scale down on click
              >
                Submit RSVP
              </motion.button>
            </motion.form>
          ) : (
            // Success Message
            <motion.div 
              className="success-message"
              variants={successVariants} // Apply success animations
              initial="hidden" // Start state
              animate="visible" // End state
              exit="hidden" // Exit state
            >
              <motion.div
                initial={{ scale: 0 }} // Start scaled down
                animate={{ scale: 1 }} // Scale to normal
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }} // Spring animation with delay
              >
                <i className="fas fa-check-circle"></i>
              </motion.div>
              <h3>Thank You!</h3>
              <p>Your RSVP has been received. We can't wait to celebrate with you!</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Rsvp;
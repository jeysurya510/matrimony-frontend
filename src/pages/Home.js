import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  // Animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8 }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { delay: 0.8, type: "spring", stiffness: 200 }
    },
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400 }
    },
    tap: { scale: 0.95 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Countdown timer data (you can make this dynamic)
  const countdownData = [
    { number: '45', label: 'Days' },
    { number: '12', label: 'Hours' },
    { number: '30', label: 'Minutes' },
    { number: '15', label: 'Seconds' }
  ];

  // Quick info cards
  const infoCards = [
    {
      icon: 'fas fa-calendar-alt',
      title: 'Wedding Date',
      description: 'October 15, 2023',
      link: '/events'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Venue',
      description: 'St. Mary\'s Church & Grand Ballroom',
      link: '/events'
    },
    {
      icon: 'fas fa-heart',
      title: 'Our Story',
      description: 'How we met and fell in love',
      link: '/story'
    },
    {
      icon: 'fas fa-camera',
      title: 'Gallery',
      description: 'Beautiful moments captured',
      link: '/gallery'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background"></div>
        <div className="container">
          <div className="hero-content">
            <motion.h1
              variants={textVariants}
              initial="hidden"
              animate="visible"
            >
              Sarah & Michael
            </motion.h1>
            <motion.p
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
            >
              We're getting married on October 15, 2023
            </motion.p>
            <motion.div
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
            >
              <Link to="/rsvp" className="btn">RSVP Now</Link>
            </motion.div>
          </div>
        </div>
        
        <motion.div 
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="scroll-arrow"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* Countdown Section */}
      <section className="countdown-section">
        <div className="container">
          <motion.div 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Counting Down to Our Special Day</h2>
            <p>Every moment brings us closer to forever</p>
          </motion.div>
          
          <motion.div 
            className="countdown-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {countdownData.map((item, index) => (
              <motion.div 
                key={item.label}
                className="countdown-item"
                variants={itemVariants}
              >
                <div className="countdown-number">{item.number}</div>
                <div className="countdown-label">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="info-section">
        <div className="container">
          <motion.div 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Wedding Details</h2>
            <p>Everything you need to know about our special day</p>
          </motion.div>
          
          <motion.div 
            className="info-cards-container"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {infoCards.map((card, index) => (
              <motion.div 
                key={card.title}
                className="info-card"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="card-icon">
                  <i className={card.icon}></i>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <Link to={card.link} className="card-link">
                  Learn More <i className="fas fa-arrow-right"></i>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Love Quote Section */}
      <section className="quote-section">
        <div className="container">
          <motion.div 
            className="quote-content"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <i className="fas fa-quote-left quote-icon"></i>
            <h3>"In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."</h3>
            <p>- Maya Angelou</p>
          </motion.div>
        </div>
      </section>

      {/* Quick Gallery Preview */}
      <section className="gallery-preview-section">
        <div className="container">
          <motion.div 
            className="section-title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Our Beautiful Journey</h2>
            <p>Some precious moments from our time together</p>
          </motion.div>
          
          <motion.div 
            className="gallery-preview"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3, 4].map((item) => (
              <motion.div 
                key={item}
                className="gallery-preview-item"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                <img 
                  src={`https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80`} 
                  alt={`Gallery preview ${item}`} 
                />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Link to="/gallery" className="btn btn-outline">
              View Full Gallery
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2>Join Us in Celebration</h2>
            <p>Your presence would mean the world to us. Please RSVP by September 15, 2023</p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/rsvp" className="btn">Confirm Your Attendance</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
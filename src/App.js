import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'; // Import routing components
import { motion, AnimatePresence } from 'framer-motion'; // Import animation components
import './App.css';

// Import components
import Header from './components/Header';
import Footer from './components/Footer';
import Loading from './components/Loading';

// Import pages
import Home from './pages/Home';
import Couple from './pages/Couple';
import Story from './pages/Story';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import RSVP from './pages/Rsvp';

function App() {
  // State to manage loading screen
  const [loading, setLoading] = useState(true);

  // useEffect to simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false); // Hide loading after 3 seconds
    }, 3000);

    return () => clearTimeout(timer); // Cleanup timer
  }, []);

  // Show loading screen if loading state is true
  if (loading) {
    return <Loading />;
  }

  return (
    <div className="App">
      {/* Header component - visible on all pages */}
      <Header />
      
      {/* AnimatePresence for page transition animations */}
      <AnimatePresence mode="wait">
        {/* Routes component defines all application routes */}
        <Routes>
          {/* Define individual routes for each page */}
          <Route path="/" element={<Home />} />
          <Route path="/couple" element={<Couple />} />
          <Route path="/story" element={<Story />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/rsvp" element={<RSVP />} />
        </Routes>
      </AnimatePresence>
      
      {/* Footer component - visible on all pages */}
      <Footer />
    </div>
  );
}

export default App;
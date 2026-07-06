import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';

import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import './App.css';

export default function App() {
  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium easeOutQuint
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    // Run requestAnimationFrame loop
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      {/* Scroll restoration on route transit */}
      <ScrollToTop />
      
      <Routes>
        {/* Main Listing Landing Page */}
        <Route path="/" element={<Home />} />
        
        {/* Dynamic Project Case Study route */}
        <Route path="/project/:id" element={<ProjectDetails />} />
      </Routes>
    </Router>
  );
}

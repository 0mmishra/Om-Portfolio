import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Services from '../sections/Services';
import WorkSection from '../components/Work/WorkSection';
import WorkflowShowcase from '../sections/WorkflowShowcase';
import TechStack from '../sections/TechStack';
import Experience from '../sections/Experience';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="main-content">
        <Hero />
        <Services />
        <WorkSection />
        <WorkflowShowcase />
        <TechStack />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

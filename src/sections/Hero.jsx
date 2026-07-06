import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import InteractiveNetwork from '../components/InteractiveNetwork';

export default function Hero() {
  const handleScrollToWork = (e) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Trust Indicators stats list
  const stats = [
    { label: 'AI Campaigns Created', value: '15+' },
    { label: 'AI Automations Deployed', value: '5+' },
    { label: 'Products Designed', value: '12+' },
    { label: 'Hours Saved via Workflows', value: '2,000+' },
    { label: 'Clients Partnered With', value: '3+' }
  ];

  // Framer Motion entry configurations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      } 
    }
  };

  return (
    <section id="hero" className="hero-section" style={{ minHeight: 'auto', paddingBottom: 'var(--spacing-4xl)' }}>
      <div className="container">
        
        {/* Main Hero Split Grid */}
        <div className="hero-grid" style={{ marginBottom: 'var(--spacing-3xl)' }}>
          
          {/* Left Column: Text Content */}
          <motion.div 
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Bold Brand Title */}
            <motion.h1 
              className="hero-headline"
              variants={itemVariants}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-6xl)',
                fontWeight: 'var(--weight-extrabold)',
                letterSpacing: '-0.04em',
                lineHeight: '1.05',
                textTransform: 'uppercase',
                marginStyle: 'none'
              }}
            >
              GEN AI + AUTOMATION + PRODUCT BUILDER
            </motion.h1>
            
            {/* Redesigned Subheading */}
            <motion.p 
              className="hero-description"
              variants={itemVariants}
              style={{
                fontSize: 'var(--text-lg)',
                lineHeight: 'var(--leading-relaxed)',
                color: 'var(--color-text-muted)',
                maxWidth: '580px',
                marginTop: 'var(--spacing-md)',
                marginBottom: 'var(--spacing-2xl)'
              }}
            >
              I design and deploy AI-driven products, high-performance marketing campaigns, and automated workflows. My work helps businesses optimize operations, reduce overhead, and accelerate growth.
            </motion.p>
            
            {/* Three Brand CTAs */}
            <motion.div 
              className="btn-group"
              variants={itemVariants}
            >
              <a 
                href="#work" 
                onClick={handleScrollToWork} 
                className="btn btn-primary"
              >
                View My Work
                <ArrowRight size={15} />
              </a>
              <a 
                href="#contact" 
                onClick={handleScrollToContact} 
                className="btn btn-secondary"
              >
                Let's Build Together
                <Send size={14} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Node Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <InteractiveNetwork />
          </motion.div>

        </div>

        {/* Minimal Trust Indicators Statistics Panel */}
        <motion.div 
          className="trust-indicators-bar"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--spacing-xl)',
            marginTop: 'var(--spacing-xl)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--spacing-lg)'
          }}
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="trust-stat-box" style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{
                fontSize: 'var(--text-2xl)',
                fontWeight: 'var(--weight-extrabold)',
                color: 'var(--color-primary)',
                letterSpacing: '-0.02em',
                lineHeight: '1.2'
              }}>
                {stat.value}
              </span>
              <span style={{
                fontSize: '10px',
                fontFamily: 'var(--font-mono)',
                color: 'var(--color-text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginTop: '2px'
              }}>
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

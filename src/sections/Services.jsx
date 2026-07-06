import React from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Video, Globe, GitBranch, Layout, Cpu } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      icon: <Megaphone size={22} />,
      title: 'AI Social Media Campaigns',
      desc: 'I design AI-powered marketing campaigns that combine strategy, visuals, copy, automation, and analytics to help brands increase engagement and reach.'
    },
    {
      icon: <Video size={22} />,
      title: 'AI Video Ads',
      desc: 'I create cinematic AI-generated advertisements, promotional videos, product launches, brand storytelling videos, and social-first content optimized for modern platforms.'
    },
    {
      icon: <Globe size={22} />,
      title: 'AI Website Building',
      desc: 'I build modern websites powered by AI—from landing pages and business websites to intelligent web experiences that convert visitors into customers.'
    },
    {
      icon: <GitBranch size={22} />,
      title: 'AI Automation',
      desc: 'I automate repetitive business processes using intelligent workflows, AI agents, APIs, and no-code/low-code automation tools to save time and reduce manual effort.'
    },
    {
      icon: <Layout size={22} />,
      title: 'UI / UX Design',
      desc: 'I design intuitive, modern, and user-focused digital experiences that combine aesthetics with functionality for web and AI products.'
    },
    {
      icon: <Cpu size={22} />,
      title: 'AI Product Building',
      desc: 'I transform ideas into production-ready AI products by combining product strategy, user experience, automation, and Generative AI technologies.'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Capabilities</span>
          <h2 className="section-title">What I Build.</h2>
          <p className="section-subtitle">
            Crafting tailored systems and user experiences by combining AI workflow automation with product development.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid-3" style={{ marginTop: 'var(--spacing-xl)' }}>
          {serviceList.map((service, index) => (
            <motion.div
              key={service.title}
              className="card service-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={cardVariants}
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                padding: 'var(--spacing-xl)'
              }}
            >
              {/* Service Icon circle frame */}
              <div className="service-icon-wrapper" style={{
                color: 'var(--color-accent)',
                backgroundColor: 'rgba(37, 99, 235, 0.05)',
                width: '46px',
                height: '46px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-md)'
              }}>
                {service.icon}
              </div>
              
              <h3 style={{ 
                fontSize: 'var(--text-base)', 
                fontWeight: 'var(--weight-bold)', 
                marginBottom: 'var(--spacing-xs)', 
                color: 'var(--color-primary)' 
              }}>
                {service.title}
              </h3>
              
              <p style={{ 
                color: 'var(--color-text-muted)', 
                fontSize: 'var(--text-sm)', 
                lineHeight: 'var(--leading-relaxed)', 
                margin: 0 
              }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

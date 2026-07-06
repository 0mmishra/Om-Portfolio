import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="projects" className="section" style={{ backgroundColor: 'var(--color-surface-dark)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', paddingTop: 'var(--spacing-2xl)', paddingBottom: 'var(--spacing-2xl)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Case Studies</span>
          <h2 className="section-title">Selected Work.</h2>
          <p className="section-subtitle">
            Editorial reviews of enterprise-grade AI products and programmatic workflow topologies.
          </p>
        </div>

        {/* Editorial Alternating Projects List */}
        <motion.div 
          className="projects-editorial-list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-3xl)',
            marginTop: 'var(--spacing-xl)'
          }}
        >
          {projects.map((project, index) => {
            const isReverse = index % 2 === 1;
            return (
              <motion.div 
                key={project.id} 
                className={`project-editorial-row ${isReverse ? 'reverse-direction' : ''}`}
                variants={projectVariants}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.05fr 0.95fr',
                  gap: 'var(--spacing-2xl)',
                  alignItems: 'center'
                }}
              >
                
                {/* Large Preview Image */}
                <div 
                  className="editorial-image-container"
                  onClick={() => navigate(`/project/${project.id}`)}
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '1px solid var(--color-border)',
                    aspectRatio: '16/10',
                    width: '100%'
                  }}
                >
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    className="editorial-img-zoom"
                  />
                </div>

                {/* Details Column */}
                <div className="editorial-details-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  
                  {/* Category Label */}
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    color: 'var(--color-text-muted)',
                    fontWeight: 'var(--weight-semibold)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: 'var(--spacing-xs)'
                  }}>
                    {project.category}
                  </span>
                  
                  {/* Project Title */}
                  <h3 
                    onClick={() => navigate(`/project/${project.id}`)}
                    style={{
                      fontSize: 'var(--text-2xl)',
                      fontWeight: 'var(--weight-bold)',
                      color: '#FFFFFF',
                      letterSpacing: '-0.02em',
                      marginBottom: 'var(--spacing-sm)',
                      cursor: 'pointer',
                      lineHeight: 'var(--leading-tight)'
                    }}
                    className="editorial-title-hover"
                  >
                    {project.title}
                  </h3>

                  {/* One-Line Description */}
                  <p style={{
                    color: 'var(--color-text-muted-light)',
                    fontSize: 'var(--text-sm)',
                    lineHeight: 'var(--leading-relaxed)',
                    marginBottom: 'var(--spacing-md)',
                    maxWidth: '440px'
                  }}>
                    {project.shortDescription}
                  </p>

                  {/* Key Business Impact Metrics */}
                  <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-lg)',
                    marginBottom: 'var(--spacing-md)',
                    borderBottom: '1px solid var(--color-border)',
                    width: '100%',
                    paddingBottom: 'var(--spacing-xs)'
                  }}>
                    {project.metrics.slice(0, 2).map((metric, idx) => (
                      <div key={idx} style={{ paddingBottom: '2px' }}>
                        <span style={{
                          fontSize: 'var(--text-base)',
                          fontWeight: 'var(--weight-bold)',
                          color: '#FFFFFF',
                          display: 'block'
                        }}>
                          {metric.value}
                        </span>
                        <span style={{
                          fontSize: '9px',
                          color: 'var(--color-text-muted)',
                          textTransform: 'uppercase',
                          fontWeight: 'var(--weight-semibold)',
                          fontFamily: 'var(--font-mono)'
                        }}>
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack names */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: 'var(--spacing-lg)' }}>
                    {project.tags.slice(0, 4).map((tag) => (
                      <span 
                        key={tag} 
                        style={{
                          fontSize: '10px',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-text-muted)'
                        }}
                      >
                        #{tag.toLowerCase()}
                      </span>
                    ))}
                  </div>

                  {/* Minimal Underlined CTA */}
                  <button 
                    onClick={() => navigate(`/project/${project.id}`)}
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 'var(--weight-semibold)',
                      color: '#FFFFFF',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: '4px 0',
                      borderBottom: '1px solid #FFFFFF',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'opacity var(--transition-fast)'
                    }}
                    className="editorial-link-cta"
                  >
                    Read Case Study
                    <ArrowRight size={14} />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>

      <style>{`
        .editorial-image-container:hover .editorial-img-zoom {
          transform: scale(1.02);
        }
        .editorial-link-cta:hover {
          opacity: 0.8;
        }
        .editorial-title-hover:hover {
          text-decoration: underline;
        }
        
        @media (min-width: 1025px) {
          .reverse-direction {
            direction: rtl;
          }
          .reverse-direction > .editorial-details-container {
            direction: ltr; /* Reset text direction to prevent text-align right */
          }
          .reverse-direction > .editorial-image-container {
            direction: ltr;
          }
        }
        
        @media (max-width: 1024px) {
          .project-editorial-row {
            grid-template-columns: 1fr !important;
            gap: var(--spacing-lg) !important;
          }
          .editorial-details-container {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </section>
  );
}

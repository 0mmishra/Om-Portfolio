import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Cpu, ExternalLink, Calendar, Code, Shield } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  // Fallback if ID is invalid
  if (!project) {
    return (
      <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1, padding: 'var(--spacing-3xl) 0' }}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: 'var(--spacing-md)' }}>Case Study Not Found</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-lg)' }}>The requested project ID does not exist in our system.</p>
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} />
              Return Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Shared Navigation Header */}
      <Navbar />

      <main className="main-content" style={{ paddingTop: 'calc(var(--header-height) + var(--spacing-xl))' }}>
        <div className="container" style={{ marginBottom: 'var(--spacing-5xl)' }}>
          
          {/* Back Navigation Row */}
          <Link to="/" className="btn-text" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--spacing-xs)', marginBottom: 'var(--spacing-lg)', paddingLeft: 0 }}>
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>

          {/* Project Header Title & Category */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">{project.category}</span>
            <h1 style={{
              fontSize: 'var(--text-5xl)',
              fontWeight: 'var(--weight-extrabold)',
              color: 'var(--color-primary)',
              letterSpacing: '-0.03em',
              marginTop: 'var(--spacing-xxs)',
              marginBottom: 'var(--spacing-xs)',
              lineHeight: 'var(--leading-tight)'
            }}>
              {project.title}
            </h1>
            <p style={{
              fontSize: 'var(--text-xl)',
              color: 'var(--color-text-muted)',
              marginBottom: 'var(--spacing-xl)',
              fontWeight: 'var(--weight-medium)',
              lineHeight: 'var(--leading-relaxed)',
              maxWidth: '720px'
            }}>
              {project.subtitle}
            </p>
          </motion.div>

          {/* Large Hero Launch Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              width: '100%',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              border: '1px solid var(--color-border)',
              aspectRatio: '21/9',
              marginBottom: 'var(--spacing-3xl)',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>

          {/* Specs Dashboard Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--spacing-md)',
            marginBottom: 'var(--spacing-3xl)'
          }} className="project-specs-grid">
            
            <div className="card spec-card-box">
              <span className="spec-label-title">Timeline</span>
              <span className="spec-value-text">{project.timeline}</span>
            </div>

            <div className="card spec-card-box">
              <span className="spec-label-title">Core AI Stack</span>
              <span className="spec-value-text" style={{ fontSize: 'var(--text-xs)' }}>{project.aiStack.split(',')[0]}</span>
            </div>

            {project.metrics.slice(0, 2).map((metric, index) => (
              <div key={index} className="card spec-card-box">
                <span className="spec-label-title">{metric.label}</span>
                <span className="spec-value-text" style={{ color: 'var(--color-accent)' }}>{metric.value}</span>
              </div>
            ))}

          </div>

          {/* Core Case Study Content Columns */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 'var(--spacing-3xl)',
            alignItems: 'start'
          }} className="project-detail-content-grid">
            
            {/* Left Column: Narrative Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2xl)' }}>
              
              {/* Problem Statement */}
              <div>
                <h2 style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  The Problem
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                  {project.problem}
                </p>
              </div>

              {/* Solution Architecture */}
              <div>
                <h2 style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  The Solution
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                  {project.solution}
                </p>
              </div>

              {/* Challenges */}
              <div>
                <h2 style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  Engineering Challenges
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                  {project.challenges}
                </p>
              </div>

              {/* Key Lessons */}
              <div>
                <h2 style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                  Lessons & Insights
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
                  {project.lessons}
                </p>
              </div>

            </div>

            {/* Right Column: Systems Topology & Media */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2xl)', position: 'sticky', top: 'calc(var(--header-height) + 20px)' }}>
              
              {/* Systems Topology Block */}
              <div className="card" style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-text-light)', borderColor: 'var(--color-border-dark)' }}>
                <h3 style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-md)' }}>
                  System Topology
                </h3>
                
                <pre style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  color: 'var(--color-text-muted-light)',
                  lineHeight: '1.4',
                  whiteSpace: 'pre-wrap',
                  backgroundColor: 'var(--color-secondary)',
                  padding: 'var(--spacing-md)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border-dark)'
                }}>
                  {project.architecture}
                </pre>
              </div>

              {/* Stack Details Box */}
              <div className="card">
                <h3 style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-md)' }}>
                  Technologies Used
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      style={{
                        fontSize: '11px',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-primary)',
                        fontWeight: 'var(--weight-semibold)',
                        borderRadius: 'var(--radius-xs)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* External Actions Group */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-xl)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-md)' }}>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ flexGrow: 1 }}>
                      Live Demo
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ flexGrow: 1 }}>
                      Source Code
                      <GithubIcon size={14} />
                    </a>
                  )}
                </div>
              </div>


              {/* Image Gallery and Captions */}
              {project.gallery && project.gallery.length > 0 && (
                <div>
                  <h3 style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--spacing-sm)' }}>
                    Artifact Gallery
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                    {project.gallery.map((img, idx) => (
                      <div key={idx} style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-card)' }}>
                        <img src={img.url} alt={img.caption} style={{ width: '100%', height: 'auto', display: 'block' }} />
                        <div style={{ padding: 'var(--spacing-sm)', borderTop: '1px solid var(--color-border)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                          {img.caption}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </main>

      <Footer />

      <style>{`
        .spec-card-box {
          display: flex;
          flex-direction: column;
          padding: var(--spacing-md) !important;
          background-color: var(--color-surface-card);
        }
        .spec-label-title {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--color-text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 2px;
        }
        .spec-value-text {
          font-size: var(--text-lg);
          font-weight: var(--weight-bold);
          color: var(--color-primary);
        }
        @media (max-width: 768px) {
          .project-specs-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: var(--spacing-sm) !important;
          }
          .project-detail-content-grid {
            grid-template-columns: 1fr !important;
            gap: var(--spacing-xl) !important;
          }
          .project-detail-content-grid div[style*="position: sticky"] {
            position: relative !important;
            top: 0 !important;
          }
        }
        @media (max-width: 480px) {
          .project-specs-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

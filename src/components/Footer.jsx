import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e, targetId) => {
    // If target is in homepage, scroll to it
    const element = document.querySelector(targetId);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="section section-dark" style={{ padding: '4rem 0 2rem' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1fr',
          gap: '3rem',
          borderBottom: '1px solid var(--color-border-dark)',
          paddingBottom: '3rem',
          marginBottom: '2rem'
        }}>
          {/* Brand Info */}
          <div>
            <Link to="/" className="logo-wrapper" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
              <Cpu className="logo-icon" style={{ color: '#2563EB' }} />
              <span className="logo-text" style={{ color: '#FFFFFF' }}>Om Mishra</span>
            </Link>
            <p style={{
              color: 'var(--color-text-muted-light)',
              fontSize: 'var(--text-sm)',
              lineHeight: 'var(--leading-relaxed)',
              maxWidth: '320px'
            }}>
              Designing and building intelligence engines, custom agent teams, and high-performance workflow automation to optimize business operations.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: 'var(--text-sm)', marginBottom: '1rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} style={{ color: 'var(--color-text-muted-light)', fontSize: 'var(--text-sm)' }}>Services</a>
              </li>
              <li>
                <a href="#work" onClick={(e) => handleLinkClick(e, '#work')} style={{ color: 'var(--color-text-muted-light)', fontSize: 'var(--text-sm)' }}>Work</a>
              </li>
              <li>
                <a href="#workflow" onClick={(e) => handleLinkClick(e, '#workflow')} style={{ color: 'var(--color-text-muted-light)', fontSize: 'var(--text-sm)' }}>AI Workflow</a>
              </li>
              <li>
                <a href="#tech-stack" onClick={(e) => handleLinkClick(e, '#tech-stack')} style={{ color: 'var(--color-text-muted-light)', fontSize: 'var(--text-sm)' }}>Tech Stack</a>
              </li>
            </ul>
          </div>

          {/* Socials / Links */}
          <div>
            <h4 style={{ color: '#FFFFFF', fontSize: 'var(--text-sm)', marginBottom: '1rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Social Connection</h4>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <a href="https://github.com/0mmishra" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border-dark)', backgroundColor: 'transparent', color: '#FFFFFF' }} aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href="https://www.linkedin.com/in/ommishra28/" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-border-dark)', backgroundColor: 'transparent', color: '#FFFFFF' }} aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            </div>
            <p style={{ color: 'var(--color-text-muted-light)', fontSize: 'var(--text-xs)' }}>
              Based in Nashik, Maharashtra • Open to Global Collaborations
            </p>
          </div>
        </div>

        {/* Lower Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          color: 'var(--color-text-muted-light)',
          fontSize: 'var(--text-xs)'
        }}>
          <p>© {currentYear} Om Mishra. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/" style={{ color: 'var(--color-text-muted-light)' }}>Privacy Policy</Link>
            <Link to="/" style={{ color: 'var(--color-text-muted-light)' }}>Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Quick responsive overrides for grid */}
      <style>{`
        @media (max-width: 768px) {
          footer div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </footer>
  );
}

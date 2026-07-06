import React from 'react';
import { Mail, MapPin, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export default function Contact() {
  return (
    <section id="contact" className="section section-dark" style={{ borderTop: '1px solid var(--color-border)', paddingBottom: 'var(--spacing-3xl)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Collaboration</span>
          <h2 className="section-title">Let's Build.</h2>
          <p className="section-subtitle">
            Initiate a structured conversation or explore general inquiries.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.95fr 1.05fr',
          gap: 'var(--spacing-3xl)',
          marginTop: 'var(--spacing-xl)'
        }} className="contact-grid">
          
          {/* Left Column: Direct Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-xs)' }}>
                Direct Channels
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', maxWidth: '340px' }}>
                Reach out directly via email, professional profiles, or complete the structured brief on the right.
              </p>
            </div>

            {/* Icon Info List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              
              {/* Email */}
              <a href="mailto:ommishra5670@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', color: 'var(--color-text)' }} className="contact-info-link">
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-card)', display: 'flex', alignItems: 'center', justifyOrigin: 'center', justifyContent: 'center' }}>
                  <Mail size={18} style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Email</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>ommishra5670@gmail.com</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/ommishra28/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', color: 'var(--color-text)' }} className="contact-info-link">
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-card)', display: 'flex', alignItems: 'center', justifyOrigin: 'center', justifyContent: 'center' }}>
                  <LinkedinIcon size={18} style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>LinkedIn</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>linkedin.com/in/ommishra28</span>
                </div>
              </a>

              {/* GitHub */}
              <a href="https://github.com/0mmishra" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', color: 'var(--color-text)' }} className="contact-info-link">
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-card)', display: 'flex', alignItems: 'center', justifyOrigin: 'center', justifyContent: 'center' }}>
                  <GithubIcon size={18} style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>GitHub</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>github.com/0mmishra</span>
                </div>
              </a>

              {/* Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-card)', display: 'flex', alignItems: 'center', justifyOrigin: 'center', justifyContent: 'center' }}>
                  <MapPin size={18} style={{ color: 'var(--color-accent)' }} />
                </div>
                <div>
                  <span style={{ fontSize: '10px', color: 'var(--color-text-muted)', display: 'block', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>Location</span>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>Nashik, Maharashtra, India • Remote Global</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Google Form Project Brief Invitation */}
          <div>
            <div className="card" style={{ padding: 'var(--spacing-2xl)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', gap: 'var(--spacing-md)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: '#FFFFFF', letterSpacing: '-0.02em', marginBottom: 'var(--spacing-xxs)' }}>
                Start a Project
              </h3>
              
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 'var(--spacing-md)' }}>
                Have an AI automation project, WhatsApp customer support brief, or marketing creative campaign in mind? Fill out the structured questionnaire on Google Forms to align on requirements.
              </p>

              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSc2c3thq1P2LJwf6FCr0TnXgC-mPYuitys04QhkU5vK5Stw3Q/viewform?usp=sharing&ouid=114742612765510358874" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ 
                  width: '100%', 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: 'var(--spacing-xs)',
                  padding: '0.8rem 1.5rem',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 'var(--weight-bold)'
                }}
              >
                <span>Fill Project Brief</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Basic responsive column layout styling override */}
      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: var(--spacing-2xl) !important;
          }
        }
      `}</style>
    </section>
  );
}

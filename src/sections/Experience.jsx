import React from 'react';
import { Briefcase, Calendar, CheckSquare } from 'lucide-react';

export default function Experience() {
  const jobs = [
    {
      role: 'AI Intern',
      company: 'SpeakGenie',
      period: 'July 2025 - Jan 2026',
      bullets: [
        'Created AI automation of WhatsApp customer support to handle incoming requests.',
        'Produced high-performance AI videos for digital growth marketing campaigns.',
        'Designed and implemented the AI creative ads UI of the web application.'
      ]
    }
  ];

  return (
    <section id="experience" className="section" style={{ backgroundColor: 'var(--color-surface-card)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Experience</span>
          <h2 className="section-title">The Career Journey.</h2>
          <p className="section-subtitle">
            A track record of deploying web architectures and scalable intelligent systems.
          </p>
        </div>

        {/* Experience Timeline */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-2xl)',
          maxWidth: '860px',
          margin: 'var(--spacing-xl) auto 0'
        }}>
          {jobs.map((job, idx) => (
            <div 
              key={idx} 
              className="card experience-item-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-md)'
              }}
            >
              {/* Header row */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                flexWrap: 'wrap',
                gap: 'var(--spacing-sm)',
                borderBottom: '1px solid var(--color-border)',
                paddingBottom: 'var(--spacing-sm)'
              }}>
                <div>
                  <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--color-primary)' }}>{job.role}</h3>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-accent)', fontWeight: 'var(--weight-semibold)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                    <Briefcase size={14} />
                    {job.company}
                  </span>
                </div>
                <span style={{
                  fontSize: 'var(--text-xs)',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-text-muted)',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Calendar size={12} />
                  {job.period}
                </span>
              </div>

              {/* Achievements Bullet List */}
              <ul style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-xs)',
                paddingLeft: 0
              }}>
                {job.bullets.map((bullet, bIdx) => (
                  <li 
                    key={bIdx}
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-muted)',
                      lineHeight: 'var(--leading-relaxed)',
                      position: 'relative',
                      paddingLeft: 'var(--spacing-lg)'
                    }}
                  >
                    <CheckSquare 
                      size={14} 
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '4px',
                        color: 'var(--color-accent)',
                        opacity: 0.8
                      }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

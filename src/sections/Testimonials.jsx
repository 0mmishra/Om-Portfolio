import React from 'react';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "Om understands the details of model orchestration. He built our automated client audit system from scratch, reducing processing times from days to seconds. The code is exceptionally clean.",
      author: "Sarah Jenkins",
      role: "Founder",
      company: "AutomateScale Agency"
    },
    {
      quote: "Most developers can call an API, but Om designs for production reality. He solved our database concurrency locks and set up dynamic prompt testing parameters that stabilized our compliance software.",
      author: "Marcus Chen",
      role: "VP of Product",
      company: "SentryLegal Corp"
    },
    {
      quote: "The multi-agent search pipeline Om deployed has transformed how our research analysts query market data. It handles high-token volumes easily and is incredibly robust.",
      author: "Elena Rostova",
      role: "Director of Analytics",
      company: "Vanguard Partners"
    }
  ];

  return (
    <section id="testimonials" className="section" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header center">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Client Feedback.</h2>
          <p className="section-subtitle">
            What founders and product leaders say about working together.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid-3" style={{ marginTop: 'var(--spacing-xl)' }}>
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className="card testimonial-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                position: 'relative'
              }}
            >
              <Quote 
                size={40} 
                style={{
                  color: 'var(--color-accent)',
                  opacity: 0.08,
                  position: 'absolute',
                  top: '20px',
                  right: '20px'
                }}
              />
              
              <p style={{
                color: 'var(--color-text)',
                fontSize: 'var(--text-sm)',
                lineHeight: 'var(--leading-relaxed)',
                fontStyle: 'italic',
                marginBottom: 'var(--spacing-xl)',
                position: 'relative',
                zIndex: 1
              }}>
                "{review.quote}"
              </p>

              <div>
                <span style={{
                  display: 'block',
                  fontWeight: 'var(--weight-bold)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--color-primary)'
                }}>
                  {review.author}
                </span>
                <span style={{
                  display: 'block',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-muted)',
                  fontFamily: 'var(--font-mono)',
                  marginTop: '2px'
                }}>
                  {review.role} • {review.company}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

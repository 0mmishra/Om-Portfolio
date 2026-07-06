import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TechStack() {
  const categories = [
    {
      name: 'Generative AI',
      items: [
        { name: 'OpenAI', level: 'Expert', desc: 'Implementing GPT models for dense text extraction, synthetic data scripting, and system auditing.', projects: 'Stratos SaaS Video, Aura Campaign' },
        { name: 'Gemini', level: 'Expert', desc: 'Leveraging multi-modal APIs and 2M token structures to digest video/audio assets.', projects: 'Logix Logistics Hub' },
        { name: 'Claude', level: 'Expert', desc: 'Crafting complex prompt templates, document parsing logic, and multi-model fallbacks.', projects: 'Clarify Compliance, Aura Campaign' },
        { name: 'OpenRouter', level: 'Expert', desc: 'Integrating API routing gates to ensure multi-model availability and backup redundancy.', projects: 'RAG Infrastructure' }
      ]
    },
    {
      name: 'Image Generation',
      items: [
        { name: 'Midjourney', level: 'Expert', desc: 'Creating premium marketing creatives, mockups, and visual graphics.', projects: 'Aura Campaign' },
        { name: 'Stable Diffusion', level: 'Advanced', desc: 'Running programmatic image placements, ControlNet formatting, and color syncs.', projects: 'Aura Campaign' },
        { name: 'DALL-E', level: 'Advanced', desc: 'Generating quick concept mockups and auxiliary content graphic segments.', projects: 'Operations UI' }
      ]
    },
    {
      name: 'Video Generation',
      items: [
        { name: 'Runway', level: 'Expert', desc: 'Deploying Gen-3 video ads, abstract interfaces, and product showcase animations.', projects: 'Stratos SaaS Video' },
        { name: 'Sora', level: 'Advanced', desc: 'Constructing cinematic product reels, voiceover synchronization, and high-fidelity video scenes.', projects: 'Stratos SaaS Video' },
        { name: 'Luma', level: 'Advanced', desc: 'Generating physics-accurate animated product simulations and transitions.', projects: 'Stratos SaaS Video' },
        { name: 'Kling', level: 'Advanced', desc: 'Creating motion-designed advertisement variations and social-first reel clips.', projects: 'Social Video Campaigns' }
      ]
    },
    {
      name: 'Automation & Flows',
      items: [
        { name: 'n8n', level: 'Expert', desc: 'Building self-hosted, complex multi-agent graphs and webhook connectors.', projects: 'Aura Campaign, Logix Hub' },
        { name: 'Activepieces', level: 'Advanced', desc: 'Creating lightweight operational pipelines for digital marketing schedules.', projects: 'Stratos SaaS Video' },
        { name: 'Zapier', level: 'Expert', desc: 'Connecting standard SaaS tools and CRMs through pre-built platform links.', projects: 'Operations Syncs' }
      ]
    },
    {
      name: 'Frontend Development',
      items: [
        { name: 'React', level: 'Expert', desc: 'Developing modular, accessible client dashboards and RAG document viewers.', projects: 'Clarify Compliance, Portfolio' },
        { name: 'Vite', level: 'Expert', desc: 'Scaffolding projects and optimizing bundle loading performance.', projects: 'Portfolio Web Application' },
        { name: 'JavaScript', level: 'Expert', desc: 'Writing clean asynchronous modules and dynamic scripting filters.', projects: 'All Projects' },
        { name: 'Tailwind CSS', level: 'Expert', desc: 'Designing responsive style components, custom layout guides, and grid architectures.', projects: 'Landing Pages & Applications' }
      ]
    },
    {
      name: 'Backend Systems',
      items: [
        { name: 'FastAPI', level: 'Expert', desc: 'Designing asynchronous endpoint services, token auditing, and schema validators.', projects: 'Logix Hub, Clarify Compliance' },
        { name: 'Python', level: 'Expert', desc: 'Structuring data manipulation pipelines, text chunking algorithms, and SDK utilities.', projects: 'All Backend Systems' }
      ]
    },
    {
      name: 'Databases & Stores',
      items: [
        { name: 'Firebase', level: 'Advanced', desc: 'Synchronizing real-time databases and hosting static pages.', projects: 'Realtime Web Projects' },
        { name: 'Supabase', level: 'Expert', desc: 'Configuring Postgres databases, user logins, and secure bucket storage.', projects: 'SaaS Platforms' }
      ]
    },
    {
      name: 'Deployment & Tools',
      items: [
        { name: 'Vercel', level: 'Expert', desc: 'Deploying serverless web portals, tracking performance, and continuous integration.', projects: 'Portfolio, SaaS Portals' },
        { name: 'Netlify', level: 'Advanced', desc: 'Managing static web apps, custom paths, and SSL triggers.', projects: 'Client Web Apps' },
        { name: 'GitHub', level: 'Expert', desc: 'Coordinating branch controls, version records, and automated Actions pipelines.', projects: 'All Projects' }
      ]
    }
  ];

  const [activeItem, setActiveItem] = useState(null);

  return (
    <section id="tech-stack" className="section" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">Technology & AI Stack.</h2>
          <p className="section-subtitle">
            An ecosystem built for operational efficiency. Hover over any technology card to examine its application and deployment specs.
          </p>
        </div>

        {/* Categories Split Grid Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: 'var(--spacing-2xl)',
          marginTop: 'var(--spacing-xl)'
        }} className="tech-stack-container">
          
          {/* Left Panel: Grid groups */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}>
            {categories.map((category) => (
              <div key={category.name}>
                <h3 style={{
                  fontSize: 'var(--text-xs)',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: 'var(--spacing-sm)',
                  borderBottom: '1px solid var(--color-border)',
                  paddingBottom: '4px'
                }}>
                  {category.name}
                </h3>
                
                {/* Horizontal flow of technology buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)' }}>
                  {category.items.map((item) => {
                    const isHovered = activeItem?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        onMouseEnter={() => setActiveItem(item)}
                        onMouseLeave={() => setActiveItem(null)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--color-border)',
                          backgroundColor: isHovered ? 'var(--color-accent)' : 'var(--color-surface-card)',
                          color: isHovered ? '#FFFFFF' : 'var(--color-text)',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 'var(--weight-semibold)',
                          transition: 'all var(--transition-fast)'
                        }}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Panel: Hover Specs Card */}
          <div style={{ position: 'sticky', top: 'calc(var(--header-height) + 20px)', height: 'fit-content' }}>
            <div className="card tech-detail-card" style={{
              backgroundColor: 'var(--color-surface-card)',
              minHeight: '280px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <AnimatePresence mode="wait">
                {activeItem ? (
                  <motion.div
                    key={activeItem.name}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      fontWeight: '700',
                      color: 'var(--color-accent)',
                      backgroundColor: 'rgba(37, 99, 235, 0.06)',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-xs)',
                      display: 'inline-block',
                      marginBottom: 'var(--spacing-md)',
                      textTransform: 'uppercase'
                    }}>
                      Proficiency: {activeItem.level}
                    </span>
                    
                    <h3 style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-primary)', marginBottom: 'var(--spacing-sm)' }}>
                      {activeItem.name}
                    </h3>
                    
                    <p style={{
                      color: 'var(--color-text-muted)',
                      fontSize: 'var(--text-sm)',
                      lineHeight: 'var(--leading-relaxed)',
                      marginBottom: 'var(--spacing-md)'
                    }}>
                      {activeItem.desc}
                    </p>

                    <div style={{
                      borderTop: '1px solid var(--color-border)',
                      paddingTop: 'var(--spacing-sm)',
                      marginTop: 'var(--spacing-md)'
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '9px',
                        color: 'var(--color-text-muted)',
                        textTransform: 'uppercase',
                        display: 'block'
                      }}>
                        Applied in project:
                      </span>
                      <span style={{
                        fontSize: 'var(--text-xs)',
                        fontWeight: 'var(--weight-semibold)',
                        color: 'var(--color-primary)'
                      }}>
                        {activeItem.projects}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}
                  >
                    <p style={{ fontSize: 'var(--text-sm)' }}>Hover over a technology in the list to inspect experience details and specific deployment projects.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .tech-stack-container {
            grid-template-columns: 1fr !important;
          }
          .tech-detail-card {
            min-height: 220px !important;
          }
        }
      `}</style>
    </section>
  );
}

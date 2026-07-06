import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Eye, Cpu, Code2, Rocket, LineChart } from 'lucide-react';

export default function WorkflowShowcase() {
  const steps = [
    {
      step: '01',
      title: 'Research',
      icon: <Search size={18} />,
      desc: 'Analyzing client operations and cataloging workflow bottlenecks.'
    },
    {
      step: '02',
      title: 'Strategy',
      icon: <Compass size={18} />,
      desc: 'Defining pipeline topologies and estimating API budgets.'
    },
    {
      step: '03',
      title: 'Design',
      icon: <Eye size={18} />,
      desc: 'Mapping UX interactions and drafting product layouts.'
    },
    {
      step: '04',
      title: 'AI Workflow',
      icon: <Cpu size={18} />,
      desc: 'Structuring agent graphs and writing system logic.'
    },
    {
      step: '05',
      title: 'Build',
      icon: <Code2 size={18} />,
      desc: 'Deploying FastAPI gateways and wiring integrations.'
    },
    {
      step: '06',
      title: 'Launch',
      icon: <Rocket size={18} />,
      desc: 'Releasing live interfaces and running connection audits.'
    },
    {
      step: '07',
      title: 'Optimize',
      icon: <LineChart size={18} />,
      desc: 'Analyzing system metrics and refining prompt caches.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="workflow" className="section section-dark" style={{ borderTop: '1px solid var(--color-border-dark)', borderBottom: '1px solid var(--color-border-dark)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag" style={{ color: 'var(--color-text-muted-light)' }}>Workflow</span>
          <h2 className="section-title">How I Build.</h2>
          <p className="section-subtitle">
            A structured, repeatable approach for transforming business objectives into operational intelligence.
          </p>
        </div>

        {/* Horizontal Scroll/Flex Timeline */}
        <motion.div 
          className="process-timeline-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 'var(--spacing-md)',
            overflowX: 'auto',
            paddingBottom: 'var(--spacing-md)',
            scrollbarWidth: 'none', // For Firefox
            msOverflowStyle: 'none' // For IE/Edge
          }}
        >
          {steps.map((item, idx) => (
            <motion.div 
              key={item.title}
              className="process-step-card"
              variants={stepVariants}
              style={{
                flex: '0 0 280px', // Fixed column width
                backgroundColor: 'var(--color-secondary)',
                border: '1px solid var(--color-border-dark)',
                borderRadius: 'var(--radius-lg)',
                padding: 'var(--spacing-lg)',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}
            >
              {/* Step indicator tag */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--spacing-lg)'
              }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 'var(--weight-semibold)',
                  color: 'var(--color-accent)'
                }}>
                  Step {item.step}
                </span>
                <div style={{
                  color: 'var(--color-text-muted-light)',
                  opacity: 0.7
                }}>
                  {item.icon}
                </div>
              </div>

              {/* Title & Description */}
              <h3 style={{
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--weight-bold)',
                color: '#FFFFFF',
                marginBottom: 'var(--spacing-xs)'
              }}>
                {item.title}
              </h3>
              
              <p style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--color-text-muted-light)',
                lineHeight: 'var(--leading-relaxed)',
                margin: 0
              }}>
                {item.desc}
              </p>

              {/* Right connector line indicator (except last item) */}
              {idx < steps.length - 1 && (
                <div className="timeline-connector-arrow" style={{
                  position: 'absolute',
                  right: '-14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-primary)',
                  border: '1px solid var(--color-border-dark)',
                  fontSize: '9px',
                  color: 'var(--color-text-muted-light)'
                }}>
                  →
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>

      <style>{`
        /* Hide scrollbar for Webkit browsers */
        .process-timeline-container::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 768px) {
          .process-step-card {
            flex: 0 0 250px !important;
          }
          .timeline-connector-arrow {
            display: none !important; /* Hide arrows on small displays for cleaner spacing */
          }
        }
      `}</style>
    </section>
  );
}

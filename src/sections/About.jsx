import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Code, ShieldCheck } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years of Experience', value: '4+' },
    { label: 'Workflows Deployed', value: '50+' },
    { label: 'Integrations Created', value: '120+' },
    { label: 'Client Satisfaction', value: '100%' }
  ];

  const milestones = [
    { year: '2025 - Present', title: 'Senior AI Engineer & Automation Architect', desc: 'Designing custom multi-agent routing engines and n8n middleware integrations for logistics and growth agencies.' },
    { year: '2023 - 2024', title: 'Generative AI Developer & Prompt Specialist', desc: 'Built high-throughput RAG systems using FastAPI, OpenRouter, and vector DBs. Deployed automation pipelines reducing manual operations by 70%.' },
    { year: '2022 - 2023', title: 'Full Stack Engineer', desc: 'Crafted premium React interfaces and Node.js backend infrastructure with an editorial design focus.' }
  ];

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--color-surface-card)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Bridging Code, Workflows, and Intelligence.</h2>
          <p className="section-subtitle">
            I craft systems that do not just process data, but make intelligent decisions.
          </p>
        </div>

        {/* Storytelling Grid */}
        <div className="about-grid">
          
          {/* Main Profile Story */}
          <div className="card profile-story-card">
            <h3>The Philosophy</h3>
            <p>
              I believe artificial intelligence is most powerful when it disappears into business logic. My focus is on creating autonomous agent squads and self-healing workflow automations that eliminate cognitive overhead.
            </p>
            <p style={{ marginTop: '1rem' }}>
              I don't just stack prompts; I build resilient routing topologies, custom FastAPI connections, caching strategies, and semantic validators that keep AI agents functioning reliably in production settings.
            </p>
            
            <div className="specialties-row">
              <div className="specialty-item">
                <Zap size={18} />
                <span>Deterministic Flows</span>
              </div>
              <div className="specialty-item">
                <Code size={18} />
                <span>Custom API Middleware</span>
              </div>
              <div className="specialty-item">
                <ShieldCheck size={18} />
                <span>Cost Optimization</span>
              </div>
            </div>
          </div>

          {/* Stats Dashboard */}
          <div className="stats-dashboard">
            {stats.map((stat, idx) => (
              <div key={idx} className="card stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Current Focus Card */}
          <div className="card focus-card">
            <h3>Current Focus</h3>
            <ul className="focus-list">
              <li>
                <strong>Stateful Agent Routing:</strong> Creating complex multi-step decision graphs inside LangGraph and CrewAI to manage logic fallbacks.
              </li>
              <li>
                <strong>Local LLM Deployment:</strong> Fine-tuning and running quantized open-source models (like Llama 3) for highly secure private operations.
              </li>
              <li>
                <strong>Semantic Caching:</strong> Building custom Redis layers to bypass costly model inferences on duplicate queries.
              </li>
            </ul>
          </div>

          {/* Timeline & Experience Journey */}
          <div className="card timeline-card">
            <h3>The Journey</h3>
            <div className="timeline-journey">
              {milestones.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <span className="timeline-year">{item.year}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

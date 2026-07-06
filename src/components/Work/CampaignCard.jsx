import React from 'react';
import { motion } from 'framer-motion';

export default function CampaignCard({ src, title, onClick }) {
  return (
    <motion.div
      className="campaign-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)',
        backgroundColor: 'var(--color-surface-card)',
        cursor: 'pointer',
        aspectRatio: '1/1'
      }}
    >
      {/* Outer zoom-bound container */}
      <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <img
          src={src}
          alt={title}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          className="gallery-img-hover"
        />
      </div>

      {/* Styled card overlay styles */}
      <style>{`
        .campaign-card:hover .gallery-img-hover {
          transform: scale(1.04);
        }
        .campaign-card {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .campaign-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md) !important;
          border-color: var(--color-accent) !important;
        }
      `}</style>
    </motion.div>
  );
}

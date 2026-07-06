import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function VideoCard({ src, title, duration, driveUrl }) {
  const videoRef = useRef(null);

  return (
    <motion.a
      href={driveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="video-card"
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
        backgroundColor: '#000000',
        cursor: 'pointer',
        aspectRatio: '16/9',
        display: 'block'
      }}
    >
      {/* Video Preview Frame (Continuous Silent Playback) */}
      <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        <video
          ref={videoRef}
          src={src}
          preload="auto"
          autoPlay
          muted
          playsInline
          loop
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          className="video-element-hover"
        />
      </div>

      {/* Hover link overlay */}
      <div className="video-card-overlay" style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.2)',
        transition: 'all var(--transition-normal)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0,
        zIndex: 5
      }}>
        {/* View on Drive Indicator */}
        <div style={{
          padding: '0.625rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          color: 'var(--color-primary)',
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--weight-bold)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)',
          boxShadow: 'var(--shadow-md)',
          transform: 'translateY(10px)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }} className="drive-badge">
          <ExternalLink size={14} />
          <span>Open in Drive</span>
        </div>
      </div>

      {/* Video Details Bottom Title */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: 'var(--spacing-md)',
        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)',
        zIndex: 10,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'end'
      }}>
        <span style={{
          color: '#FFFFFF',
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--weight-semibold)',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
        }}>
          {title}
        </span>
        
        {duration && (
          <span style={{
            fontSize: '9px',
            fontFamily: 'var(--font-mono)',
            color: '#FFFFFF',
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '2px 6px',
            borderRadius: 'var(--radius-xs)'
          }}>
            {duration}
          </span>
        )}
      </div>

      <style>{`
        .video-card:hover .video-element-hover {
          transform: scale(1.03);
        }
        .video-card-overlay {
          backdrop-filter: blur(0px);
          -webkit-backdrop-filter: blur(0px);
        }
        .video-card:hover .video-card-overlay {
          opacity: 1 !important;
          background-color: rgba(15, 23, 42, 0.45) !important;
          backdrop-filter: blur(2px);
          -webkit-backdrop-filter: blur(2px);
        }
        .video-card:hover .drive-badge {
          transform: translateY(0) !important;
        }
        .video-card {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .video-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md) !important;
          border-color: var(--color-accent) !important;
        }
      `}</style>
    </motion.a>
  );
}

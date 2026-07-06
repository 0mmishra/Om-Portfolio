import React from 'react';
import { motion } from 'framer-motion';

export default function WorkTabs({ activeTab, onChangeTab }) {
  const tabs = [
    { id: 'campaigns', label: 'AI Social Media Campaigns' },
    { id: 'videos', label: 'AI Videos' }
  ];

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 'var(--spacing-2xl)'
    }}>
      <div 
        role="tablist"
        aria-label="Portfolio sections"
        style={{
          display: 'flex',
          backgroundColor: 'var(--color-surface)',
          padding: '4px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          position: 'relative',
          gap: '2px'
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              id={`${tab.id}-tab`}
              onClick={() => onChangeTab(tab.id)}
              style={{
                padding: '0.625rem 1.25rem',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-semibold)',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--color-surface)' : 'var(--color-text-muted)',
                position: 'relative',
                transition: 'color var(--transition-fast)',
                backgroundColor: 'transparent',
                zIndex: 5,
                outline: 'none'
              }}
              className="tab-trigger-button"
            >
              {/* Sliding Background highlight indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--color-primary)',
                    borderRadius: 'var(--radius-md)',
                    zIndex: -1
                  }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      <style>{`
        .tab-trigger-button:focus-visible {
          box-shadow: 0 0 0 2px var(--color-accent);
        }
        .tab-trigger-button:hover:not([aria-selected="true"]) {
          color: var(--color-text) !important;
        }
      `}</style>
    </div>
  );
}

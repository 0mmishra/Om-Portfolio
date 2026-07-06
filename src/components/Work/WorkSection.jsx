import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WorkTabs from './WorkTabs';
import CampaignGallery from './CampaignGallery';
import VideoGallery from './VideoGallery';

export default function WorkSection() {
  const [activeTab, setActiveTab] = useState('campaigns');

  return (
    <section id="work" className="section" style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header center">
          <span className="section-tag">Gallery</span>
          <h2 className="section-title">My Work.</h2>
          <p className="section-subtitle" style={{ maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
            A collection of AI-powered campaigns, creative videos, and digital experiences built to help businesses grow, automate, and stand out online.
          </p>
        </div>

        {/* Tab Selectors */}
        <WorkTabs activeTab={activeTab} onChangeTab={setActiveTab} />

        {/* Tab Content Panel wrapper */}
        <div style={{ position: 'relative', minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            {activeTab === 'campaigns' ? (
              <motion.div
                key="campaigns-panel"
                id="campaigns-panel"
                role="tabpanel"
                aria-labelledby="campaigns-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <CampaignGallery />
              </motion.div>
            ) : (
              <motion.div
                key="videos-panel"
                id="videos-panel"
                role="tabpanel"
                aria-labelledby="videos-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <VideoGallery />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

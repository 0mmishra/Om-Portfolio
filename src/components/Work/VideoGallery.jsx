import React from 'react';
import VideoCard from './VideoCard';

export default function VideoGallery() {
  // Video definitions matching the exact casing and naming anomalies in public/, with Google Drive shares
  const videos = [
    { 
      src: '/Video_1.mp4', 
      title: 'Stratos Launch Reel', 
      duration: '0:18', 
      driveUrl: 'https://docs.google.com/videos/d/1fkvP7W62Rv1KCZq3xXhawJ91_iNgWNgc4xW84l2STLU/edit?usp=sharing' 
    },
    { 
      src: '/Video_2.mp4', 
      title: 'Flow Automations Promo', 
      duration: '0:22', 
      driveUrl: 'https://drive.google.com/file/d/1QCGnlk10JsQ8p9Xo1TphnNdCB5CrDNkH/view?usp=sharing' 
    },
    { 
      src: '/Video_3.mp4', 
      title: 'Omni-Channel Brand Showcase', 
      duration: '0:15', 
      driveUrl: 'https://drive.google.com/file/d/1vBnw4IsZTuGAZmWh2uOs6mtDNJkhcuR1/view?usp=sharing' 
    },
    { 
      src: '/Video_4.mp4', 
      title: 'Product Integration Teaser', 
      duration: '0:30', 
      driveUrl: 'https://drive.google.com/file/d/1HWjVTK7jGpGnSsDkuOxoR4IKEoP4rYKw/view?usp=sharing' 
    },
    { 
      src: '/Video_5.mp4', 
      title: 'Aura Social Ad Campaign', 
      duration: '0:15', 
      driveUrl: 'https://drive.google.com/file/d/1jhk7Bj9n0scqYSs8u_PeKJR_1VVnlAC5/view?usp=sharing' 
    },
    { 
      src: '/VIdeo_6.mp4', 
      title: 'AI Systems Deep Dive', 
      duration: '0:25', 
      driveUrl: 'https://drive.google.com/file/d/1DADiK-Zv9wrMz3X6G5Q8V_ruLj09St5a/view?usp=sharing' 
    },
    { 
      src: '/Bideo_7.mp4', 
      title: 'Operations Intelligence Reel', 
      duration: '0:20', 
      driveUrl: 'https://drive.google.com/file/d/1YSwct9Rv0WsuXOvkkt10GTvQdIg0_Cx-/view?usp=sharing' 
    }
  ];

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Expanded 2-Column Videos Grid */}
      <div className="video-gallery-grid">
        {videos.map((vid, idx) => (
          <VideoCard
            key={idx}
            src={vid.src}
            title={vid.title}
            duration={vid.duration}
            driveUrl={vid.driveUrl}
          />
        ))}
      </div>

      {/* Styled 2-Column Responsive Layout */}
      <style>{`
        .video-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-xl);
          max-width: 1100px;
          margin-left: auto;
          margin-right: auto;
        }
        @media (max-width: 768px) {
          .video-gallery-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }
        }
      `}</style>
    </div>
  );
}

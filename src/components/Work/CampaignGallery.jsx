import React, { useState } from 'react';
import CampaignCard from './CampaignCard';
import Lightbox from './Lightbox';

export default function CampaignGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Exact file mappings matching case anomalies in the public/ folder
  const images = [
    { src: '/Img1.png', title: 'Social Campaign Asset 01' },
    { src: '/img2.png', title: 'Social Campaign Asset 02' },
    { src: '/img3.png', title: 'Social Campaign Asset 03' },
    { src: '/img4.png', title: 'Social Campaign Asset 04' },
    { src: '/img5.png', title: 'Social Campaign Asset 05' },
    { src: '/img6.png', title: 'Social Campaign Asset 06' },
    { src: '/img7.png', title: 'Social Campaign Asset 07' },
    { src: '/img8.png', title: 'Social Campaign Asset 08' },
    { src: '/img9.png', title: 'Social Campaign Asset 09' },
    { src: '/img10.png', title: 'Social Campaign Asset 10' },
    { src: '/img11.png', title: 'Social Campaign Asset 11' },
    { src: '/img12.png', title: 'Social Campaign Asset 12' }
  ];

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ position: 'relative' }}>
      
      {/* Responsive Gallery Grid */}
      <div className="campaign-grid">
        {images.map((img, idx) => (
          <CampaignCard
            key={idx}
            src={img.src}
            title={img.title}
            onClick={() => setLightboxIndex(idx)}
          />
        ))}
      </div>

      {/* Fullscreen Lightbox Frame */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}

      {/* Styled responsive overrides */}
      <style>{`
        .campaign-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-lg);
        }
        @media (max-width: 1024px) {
          .campaign-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 580px) {
          .campaign-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

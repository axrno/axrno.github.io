import React, { useState } from 'react';
import { ArtItem, Lightbox } from '../components/index.js';
import { artworks } from '../data/artworks.js';
import { siteConfig } from '../data/config.js';

const ArtPage = () => {
  const [selectedArt, setSelectedArt] = useState(null);

  return (
    <div className="page art-page">
      <header className="page-header">
        <h1>Art</h1>
        <p className="page-description">{siteConfig.artDescription}</p>
      </header>

      <div className="art-grid">
        {artworks.map((art, index) => (
          <ArtItem 
            key={art.id}
            art={art}
            index={index}
            onClick={setSelectedArt}
          />
        ))}
      </div>

      <Lightbox 
        art={selectedArt} 
        onClose={() => setSelectedArt(null)} 
      />
    </div>
  );
};

export default ArtPage;

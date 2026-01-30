import React from 'react';

const ArtItem = ({ art, index, onClick }) => (
  <div 
    className="art-item"
    style={{ animationDelay: `${index * 0.1}s` }}
    onClick={() => onClick(art)}
  >
    <div className="art-image-container">
      <img src={art.image} alt={art.title} className="art-image" />
    </div>
    <div className="art-info">
      <h3 className="art-title">{art.title}</h3>
      <p className="art-meta">{art.year} · {art.medium}</p>
    </div>
  </div>
);

export default ArtItem;

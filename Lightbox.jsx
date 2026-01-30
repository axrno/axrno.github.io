import React from 'react';

const Lightbox = ({ art, onClose }) => {
  if (!art) return null;

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <img src={art.image} alt={art.title} />
        <div className="lightbox-info">
          <h2>{art.title}</h2>
          <p>{art.year} · {art.medium}</p>
        </div>
        <button className="lightbox-close" onClick={onClose}>×</button>
      </div>
    </div>
  );
};

export default Lightbox;

import React from 'react';

const Nav = ({ currentPage, setCurrentPage, darkMode, setDarkMode }) => (
  <nav className="nav">
    <div className="nav-left">
      <button 
        className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
        onClick={() => setCurrentPage('home')}
      >
        ●
      </button>
    </div>
    <div className="nav-right">
      <button 
        className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
        onClick={() => setCurrentPage('home')}
      >
        Home
      </button>
      <button 
        className={`nav-link ${currentPage === 'art' ? 'active' : ''}`}
        onClick={() => setCurrentPage('art')}
      >
        Art
      </button>
      <button 
        className={`nav-link ${currentPage === 'writing' ? 'active' : ''}`}
        onClick={() => setCurrentPage('writing')}
      >
        Writing
      </button>
      <button 
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle dark mode"
      >
        {darkMode ? '○' : '●'}
      </button>
    </div>
  </nav>
);

export default Nav;

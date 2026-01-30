import React, { useState, useEffect } from 'react';
import { Nav } from './components/index.js';
import { HomePage, ArtPage, WritingPage, PostPage } from './pages/index.js';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const renderPage = () => {
    switch (currentPage) {
      case 'art':
        return <ArtPage />;
      case 'writing':
        return (
          <WritingPage 
            setCurrentPage={setCurrentPage} 
            setSelectedPost={setSelectedPost} 
          />
        );
      case 'post':
        return selectedPost ? (
          <PostPage 
            post={selectedPost} 
            setCurrentPage={setCurrentPage} 
          />
        ) : (
          <WritingPage 
            setCurrentPage={setCurrentPage} 
            setSelectedPost={setSelectedPost} 
          />
        );
      default:
        return <HomePage />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Nav 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      {renderPage()}
    </div>
  );
};

export default App;

import React from 'react';

const PostPage = ({ post, setCurrentPage }) => (
  <div className="page post-page">
    <button className="back-link" onClick={() => setCurrentPage('writing')}>
      ← Back to Writing
    </button>
    
    <article className="post-full">
      <header className="post-header">
        <div className="post-date">{post.date}</div>
        <h1 className="post-title-full">{post.title}</h1>
        <div className="post-tags">
          {post.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </header>
      
      <div 
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  </div>
);

export default PostPage;

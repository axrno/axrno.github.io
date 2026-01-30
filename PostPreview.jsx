import React from 'react';

const PostPreview = ({ post, index, onClick }) => (
  <article 
    className="post-preview"
    style={{ animationDelay: `${index * 0.1}s` }}
    onClick={onClick}
  >
    <div className="post-date">{post.date}</div>
    <h2 className="post-title">{post.title}</h2>
    <p className="post-excerpt">{post.excerpt}</p>
    <div className="post-tags">
      {post.tags.map(tag => (
        <span key={tag} className="tag">{tag}</span>
      ))}
    </div>
  </article>
);

export default PostPreview;

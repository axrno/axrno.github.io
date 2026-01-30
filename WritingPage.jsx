import React from 'react';
import { PostPreview } from '../components/index.js';
import { blogPosts } from '../data/posts.js';
import { siteConfig } from '../data/config.js';

const WritingPage = ({ setCurrentPage, setSelectedPost }) => (
  <div className="page writing-page">
    <header className="page-header">
      <h1>Writing</h1>
      <p className="page-description">{siteConfig.writingDescription}</p>
    </header>

    <div className="posts-list">
      {blogPosts.map((post, index) => (
        <PostPreview
          key={post.id}
          post={post}
          index={index}
          onClick={() => {
            setSelectedPost(post);
            setCurrentPage('post');
          }}
        />
      ))}
    </div>
  </div>
);

export default WritingPage;

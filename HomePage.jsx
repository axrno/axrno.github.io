import React from 'react';
import { siteConfig } from '../data/config.js';
import { blogPosts } from '../data/posts.js';

const HomePage = () => (
  <div className="page home-page">
    <header className="hero">
      <h1 className="hero-title">{siteConfig.name}</h1>
      <p className="hero-subtitle">{siteConfig.title}</p>
    </header>
    
    <section className="intro">
      {siteConfig.intro.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </section>

    <section className="links-section">
      <h2>Elsewhere</h2>
      <div className="links">
        {siteConfig.links.map(link => (
          <a 
            key={link.label}
            href={link.url} 
            className="link" 
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>

    <section className="recent-section">
      <h2>Recent</h2>
      <ul className="recent-list">
        {blogPosts.slice(0, 3).map(post => (
          <li key={post.id}>
            <span className="recent-date">{post.date}</span>
            <span className="recent-item">{post.title}</span>
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default HomePage;

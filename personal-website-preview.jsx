import React, { useState, useEffect } from 'react';

// ============================================
// DATA
// ============================================

const siteConfig = {
  name: "Arno",
  title: "Software engineer & creative technologist",
  intro: [
    "I build things at the intersection of code and creativity—audio visualizers, generative art, and systems that make computers feel more human.",
    "Currently studying software engineering, with deep interests in C programming, audio processing, and understanding complex systems from first principles."
  ],
  links: [
    { label: "GitHub", url: "https://github.com", external: true },
    { label: "Twitter", url: "https://twitter.com", external: true },
    { label: "Email", url: "mailto:hello@example.com", external: false }
  ],
  artDescription: "Explorations in generative systems, audio-reactive visuals, and digital media.",
  writingDescription: "Thoughts on software, creativity, and the systems that shape our world."
};

const blogPosts = [
  {
    id: 1,
    title: "Building Audio Visualizers with WebGL",
    date: "January 2026",
    excerpt: "Exploring the intersection of audio analysis and real-time graphics...",
    content: `<p>Creating immersive audio visualizers requires understanding both the frequency domain of sound and the capabilities of modern graphics APIs.</p><h3>The Fast Fourier Transform</h3><p>At the heart of any audio visualizer is frequency analysis:</p><div class="math">X_k = Σ x_n · e^(-i2πkn/N)</div><h3>WebGL Implementation</h3><pre><code>uniform float uFrequencies[64];
uniform float uTime;

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float freq = uFrequencies[int(uv.x * 64.0)];
    vec3 color = vec3(sin(uTime + freq * 3.14) * 0.5 + 0.5, freq, cos(uTime * 0.5) * 0.5 + 0.5);
    gl_FragColor = vec4(color, 1.0);
}</code></pre>`,
    tags: ["graphics", "audio", "webgl"]
  },
  {
    id: 2,
    title: "Memory Management in C: A Deep Dive",
    date: "December 2025",
    excerpt: "Understanding pointers, allocation, and the art of not leaking memory...",
    content: `<p>After working on several C projects, I've developed a mental model for memory that I want to share.</p><h3>The Stack vs The Heap</h3><pre><code>// Stack allocation
void stack_example() {
    int local_array[100];
}

// Heap allocation
void heap_example() {
    int *dynamic = malloc(100 * sizeof(int));
    if (!dynamic) return;
    free(dynamic);
    dynamic = NULL;
}</code></pre><h3>The Rule of Ownership</h3><div class="math">refcount > 0 ⟹ memory valid</div>`,
    tags: ["c", "systems", "memory"]
  },
  {
    id: 3,
    title: "On Creative Constraints",
    date: "November 2025",
    excerpt: "Why limitations breed innovation...",
    content: `<p>There's a paradox in creative work: unlimited freedom often produces mediocre results, while constraints spark innovation.</p><h3>The Mathematics of Constraint</h3><div class="math">|S_constrained| = |S| ∩ C₁ ∩ C₂ ∩ ... ∩ Cₙ</div><p>The reduced space is navigable. We can explore it thoroughly rather than wandering aimlessly.</p>`,
    tags: ["creativity", "philosophy"]
  }
];

const artworks = [
  { id: 1, title: "Frequency Domain", year: "2025", medium: "Digital", image: "https://images.unsplash.com/photo-1634017839464-5c339bbe3c35?w=800&q=80" },
  { id: 2, title: "Memory Fragments", year: "2025", medium: "Generative", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80" },
  { id: 3, title: "Waveform Study I", year: "2024", medium: "Digital", image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80" },
  { id: 4, title: "Recursive Dreams", year: "2024", medium: "Generative", image: "https://images.unsplash.com/photo-1633177317976-3f9bc45e1d1d?w=800&q=80" },
  { id: 5, title: "Spectral Analysis", year: "2024", medium: "Digital", image: "https://images.unsplash.com/photo-1620121692029-d088224ddc74?w=800&q=80" },
  { id: 6, title: "Untitled (Loop)", year: "2023", medium: "Generative", image: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80" },
];

// ============================================
// COMPONENTS
// ============================================

const Nav = ({ currentPage, setCurrentPage, darkMode, setDarkMode }) => (
  <nav className="nav">
    <div className="nav-left">
      <button className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')}>●</button>
    </div>
    <div className="nav-right">
      <button className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')}>Home</button>
      <button className={`nav-link ${currentPage === 'art' ? 'active' : ''}`} onClick={() => setCurrentPage('art')}>Art</button>
      <button className={`nav-link ${currentPage === 'writing' ? 'active' : ''}`} onClick={() => setCurrentPage('writing')}>Writing</button>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>{darkMode ? '○' : '●'}</button>
    </div>
  </nav>
);

const Lightbox = ({ art, onClose }) => art && (
  <div className="lightbox" onClick={onClose}>
    <div className="lightbox-content" onClick={e => e.stopPropagation()}>
      <img src={art.image} alt={art.title} />
      <div className="lightbox-info"><h2>{art.title}</h2><p>{art.year} · {art.medium}</p></div>
      <button className="lightbox-close" onClick={onClose}>×</button>
    </div>
  </div>
);

const ArtItem = ({ art, index, onClick }) => (
  <div className="art-item" style={{ animationDelay: `${index * 0.1}s` }} onClick={() => onClick(art)}>
    <div className="art-image-container"><img src={art.image} alt={art.title} className="art-image" /></div>
    <h3 className="art-title">{art.title}</h3>
    <p className="art-meta">{art.year} · {art.medium}</p>
  </div>
);

const PostPreview = ({ post, index, onClick }) => (
  <article className="post-preview" style={{ animationDelay: `${index * 0.1}s` }} onClick={onClick}>
    <div className="post-date">{post.date}</div>
    <h2 className="post-title">{post.title}</h2>
    <p className="post-excerpt">{post.excerpt}</p>
    <div className="post-tags">{post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
  </article>
);

// ============================================
// PAGES
// ============================================

const HomePage = () => (
  <div className="page home-page">
    <header className="hero">
      <h1 className="hero-title">{siteConfig.name}</h1>
      <p className="hero-subtitle">{siteConfig.title}</p>
    </header>
    <section className="intro">{siteConfig.intro.map((p, i) => <p key={i}>{p}</p>)}</section>
    <section className="links-section">
      <h2>Elsewhere</h2>
      <div className="links">{siteConfig.links.map(l => <a key={l.label} href={l.url} className="link" target={l.external ? "_blank" : undefined} rel={l.external ? "noopener" : undefined}>{l.label}</a>)}</div>
    </section>
    <section className="recent-section">
      <h2>Recent</h2>
      <ul className="recent-list">{blogPosts.slice(0, 3).map(p => <li key={p.id}><span className="recent-date">{p.date}</span><span>{p.title}</span></li>)}</ul>
    </section>
  </div>
);

const ArtPage = () => {
  const [selected, setSelected] = useState(null);
  return (
    <div className="page art-page">
      <header className="page-header"><h1>Art</h1><p className="page-description">{siteConfig.artDescription}</p></header>
      <div className="art-grid">{artworks.map((a, i) => <ArtItem key={a.id} art={a} index={i} onClick={setSelected} />)}</div>
      <Lightbox art={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

const WritingPage = ({ setCurrentPage, setSelectedPost }) => (
  <div className="page writing-page">
    <header className="page-header"><h1>Writing</h1><p className="page-description">{siteConfig.writingDescription}</p></header>
    <div className="posts-list">{blogPosts.map((p, i) => <PostPreview key={p.id} post={p} index={i} onClick={() => { setSelectedPost(p); setCurrentPage('post'); }} />)}</div>
  </div>
);

const PostPage = ({ post, setCurrentPage }) => (
  <div className="page post-page">
    <button className="back-link" onClick={() => setCurrentPage('writing')}>← Back to Writing</button>
    <article>
      <header className="post-header">
        <div className="post-date">{post.date}</div>
        <h1 className="post-title-full">{post.title}</h1>
        <div className="post-tags">{post.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
      </header>
      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  </div>
);

// ============================================
// APP
// ============================================

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPost, setSelectedPost] = useState(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'art': return <ArtPage />;
      case 'writing': return <WritingPage setCurrentPage={setCurrentPage} setSelectedPost={setSelectedPost} />;
      case 'post': return selectedPost ? <PostPage post={selectedPost} setCurrentPage={setCurrentPage} /> : <WritingPage setCurrentPage={setCurrentPage} setSelectedPost={setSelectedPost} />;
      default: return <HomePage />;
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=JetBrains+Mono:wght@400;500&display=swap');
        :root{--font-serif:'Newsreader',Georgia,serif;--font-mono:'JetBrains Mono',monospace;--bg-light:#FAF9F7;--bg-secondary-light:#F2F1EF;--text-light:#1a1a1a;--text-secondary-light:#666;--border-light:#e5e4e2;--bg-dark:#1a1a1a;--bg-secondary-dark:#242424;--text-dark:#e8e8e8;--text-secondary-dark:#999;--border-dark:#333}
        *{margin:0;padding:0;box-sizing:border-box}
        html{font-size:18px}
        body{font-family:var(--font-serif);line-height:1.7;-webkit-font-smoothing:antialiased}
        .app{min-height:100vh;transition:background-color .3s,color .3s}
        .app.light{background:var(--bg-light);color:var(--text-light)}
        .app.dark{background:var(--bg-dark);color:var(--text-dark)}
        .nav{position:fixed;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:1.5rem 2rem;z-index:100;backdrop-filter:blur(10px)}
        .light .nav{background:rgba(250,249,247,.9)}
        .dark .nav{background:rgba(26,26,26,.9)}
        .nav-left,.nav-right{display:flex;align-items:center;gap:2rem}
        .nav-link{font-family:var(--font-serif);font-size:.9rem;background:none;border:none;cursor:pointer;transition:opacity .2s}
        .light .nav-link{color:var(--text-secondary-light)}
        .dark .nav-link{color:var(--text-secondary-dark)}
        .nav-link:hover,.nav-link.active{opacity:1}
        .light .nav-link:hover,.light .nav-link.active{color:var(--text-light)}
        .dark .nav-link:hover,.dark .nav-link.active{color:var(--text-dark)}
        .theme-toggle{font-size:1.2rem;background:none;border:none;cursor:pointer;padding:.25rem;transition:transform .3s}
        .light .theme-toggle{color:var(--text-light)}
        .dark .theme-toggle{color:var(--text-dark)}
        .theme-toggle:hover{transform:scale(1.1)}
        .page{max-width:680px;margin:0 auto;padding:8rem 2rem 4rem;animation:fadeIn .5s}
        @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .hero{margin-bottom:4rem}
        .hero-title{font-size:3.5rem;font-weight:400;letter-spacing:-.02em;margin-bottom:.5rem}
        .hero-subtitle{font-size:1.1rem;font-style:italic}
        .light .hero-subtitle{color:var(--text-secondary-light)}
        .dark .hero-subtitle{color:var(--text-secondary-dark)}
        .intro{margin-bottom:4rem}
        .intro p{margin-bottom:1.5rem}
        .links-section,.recent-section{margin-bottom:4rem}
        .links-section h2,.recent-section h2{font-size:.85rem;font-weight:500;text-transform:uppercase;letter-spacing:.1em;margin-bottom:1.5rem}
        .light .links-section h2,.light .recent-section h2{color:var(--text-secondary-light)}
        .dark .links-section h2,.dark .recent-section h2{color:var(--text-secondary-dark)}
        .links{display:flex;gap:2rem;flex-wrap:wrap}
        .link{text-decoration:none;transition:opacity .2s}
        .light .link{color:var(--text-light)}
        .dark .link{color:var(--text-dark)}
        .link:hover{opacity:.6}
        .recent-list{list-style:none}
        .recent-list li{display:flex;gap:2rem;padding:.75rem 0;align-items:baseline}
        .light .recent-list li{border-bottom:1px solid var(--border-light)}
        .dark .recent-list li{border-bottom:1px solid var(--border-dark)}
        .recent-date{font-family:var(--font-mono);font-size:.8rem;min-width:100px}
        .light .recent-date{color:var(--text-secondary-light)}
        .dark .recent-date{color:var(--text-secondary-dark)}
        .art-page{max-width:1000px}
        .page-header{margin-bottom:4rem}
        .page-header h1{font-size:2.5rem;font-weight:400;margin-bottom:1rem}
        .page-description{font-style:italic}
        .light .page-description{color:var(--text-secondary-light)}
        .dark .page-description{color:var(--text-secondary-dark)}
        .art-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:2rem}
        .art-item{cursor:pointer;transition:transform .3s;animation:slideUp .5s both}
        .art-item:hover{transform:translateY(-4px)}
        .art-image-container{aspect-ratio:4/3;overflow:hidden;margin-bottom:1rem}
        .light .art-image-container{background:var(--bg-secondary-light)}
        .dark .art-image-container{background:var(--bg-secondary-dark)}
        .art-image{width:100%;height:100%;object-fit:cover;transition:transform .5s}
        .art-item:hover .art-image{transform:scale(1.05)}
        .art-title{font-size:1.1rem;font-weight:400;margin-bottom:.25rem}
        .art-meta{font-size:.85rem}
        .light .art-meta{color:var(--text-secondary-light)}
        .dark .art-meta{color:var(--text-secondary-dark)}
        .lightbox{position:fixed;inset:0;background:rgba(0,0,0,.95);display:flex;align-items:center;justify-content:center;z-index:200;animation:fadeIn .3s;padding:2rem}
        .lightbox-content{position:relative;max-width:90vw;max-height:90vh}
        .lightbox-content img{max-width:100%;max-height:80vh;object-fit:contain}
        .lightbox-info{color:#fff;padding:1.5rem 0}
        .lightbox-info h2{font-weight:400;margin-bottom:.5rem}
        .lightbox-info p{color:#999}
        .lightbox-close{position:absolute;top:-3rem;right:0;background:none;border:none;color:#fff;font-size:2rem;cursor:pointer;opacity:.7;transition:opacity .2s}
        .lightbox-close:hover{opacity:1}
        .posts-list{display:flex;flex-direction:column;gap:3rem}
        .post-preview{cursor:pointer;padding-bottom:3rem;animation:slideUp .5s both;transition:opacity .2s}
        .light .post-preview{border-bottom:1px solid var(--border-light)}
        .dark .post-preview{border-bottom:1px solid var(--border-dark)}
        .post-preview:hover{opacity:.7}
        .post-date{font-family:var(--font-mono);font-size:.8rem;margin-bottom:.5rem}
        .light .post-date{color:var(--text-secondary-light)}
        .dark .post-date{color:var(--text-secondary-dark)}
        .post-title{font-size:1.5rem;font-weight:400;margin-bottom:.75rem}
        .post-excerpt{margin-bottom:1rem}
        .light .post-excerpt{color:var(--text-secondary-light)}
        .dark .post-excerpt{color:var(--text-secondary-dark)}
        .post-tags{display:flex;gap:.5rem;flex-wrap:wrap}
        .tag{font-family:var(--font-mono);font-size:.75rem;padding:.25rem .75rem;border-radius:100px}
        .light .tag{background:var(--bg-secondary-light);color:var(--text-secondary-light)}
        .dark .tag{background:var(--bg-secondary-dark);color:var(--text-secondary-dark)}
        .back-link{display:inline-block;font-family:var(--font-mono);font-size:.85rem;margin-bottom:3rem;background:none;border:none;cursor:pointer;transition:opacity .2s}
        .light .back-link{color:var(--text-secondary-light)}
        .dark .back-link{color:var(--text-secondary-dark)}
        .back-link:hover{opacity:.6}
        .post-header{margin-bottom:3rem}
        .post-title-full{font-size:2.5rem;font-weight:400;margin:.5rem 0 1rem;line-height:1.2}
        .post-content{line-height:1.8}
        .post-content p{margin-bottom:1.5rem}
        .post-content h3{font-size:1.3rem;font-weight:500;margin:2.5rem 0 1rem}
        .post-content pre{padding:1.5rem;overflow-x:auto;font-family:var(--font-mono);font-size:.85rem;line-height:1.6;margin:2rem 0;border-radius:4px}
        .light .post-content pre{background:var(--bg-secondary-light);border:1px solid var(--border-light)}
        .dark .post-content pre{background:var(--bg-secondary-dark);border:1px solid var(--border-dark)}
        .post-content code{font-family:var(--font-mono)}
        .post-content .math{font-family:var(--font-mono);font-size:1rem;text-align:center;padding:2rem;margin:2rem 0;border-radius:4px}
        .light .post-content .math{background:var(--bg-secondary-light)}
        .dark .post-content .math{background:var(--bg-secondary-dark)}
        @media(max-width:768px){html{font-size:16px}.nav{padding:1rem 1.5rem}.nav-right{gap:1.25rem}.page{padding:6rem 1.5rem 3rem}.hero-title{font-size:2.5rem}.recent-list li{flex-direction:column;gap:.25rem}.art-grid{grid-template-columns:1fr}}
      `}</style>
      <Nav currentPage={currentPage} setCurrentPage={setCurrentPage} darkMode={darkMode} setDarkMode={setDarkMode} />
      {renderPage()}
    </div>
  );
}

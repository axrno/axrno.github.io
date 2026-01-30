export const blogPosts = [
  {
    id: 1,
    title: "Building Audio Visualizers with WebGL",
    date: "January 2026",
    excerpt: "Exploring the intersection of audio analysis and real-time graphics...",
    content: `
      <p>Creating immersive audio visualizers requires understanding both the frequency domain of sound and the capabilities of modern graphics APIs. In this post, I'll walk through my approach to building EDM-style visualizers.</p>
      
      <h3>The Fast Fourier Transform</h3>
      <p>At the heart of any audio visualizer is frequency analysis. The FFT allows us to decompose a time-domain signal into its constituent frequencies:</p>
      
      <div class="math">X_k = \\sum_{n=0}^{N-1} x_n \\cdot e^{-i2\\pi kn/N}</div>
      
      <p>Where <span class="math-inline">X_k</span> represents the k-th frequency bin and <span class="math-inline">x_n</span> is our audio sample at time n.</p>
      
      <h3>WebGL Implementation</h3>
      <p>Here's a basic fragment shader for reactive visuals:</p>
      
      <pre><code class="language-glsl">uniform float uFrequencies[64];
uniform float uTime;

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    float freq = uFrequencies[int(uv.x * 64.0)];
    
    vec3 color = vec3(
        sin(uTime + freq * 3.14) * 0.5 + 0.5,
        freq,
        cos(uTime * 0.5) * 0.5 + 0.5
    );
    
    gl_FragColor = vec4(color, 1.0);
}</code></pre>

      <p>The key is mapping frequency magnitudes to visual parameters—color, position, scale—in ways that feel organic and responsive to the music's energy.</p>
    `,
    tags: ["graphics", "audio", "webgl"]
  },
  {
    id: 2,
    title: "Memory Management in C: A Deep Dive",
    date: "December 2025",
    excerpt: "Understanding pointers, allocation, and the art of not leaking memory...",
    content: `
      <p>After working on several C projects, I've developed a mental model for memory that I want to share. It's less about the mechanics and more about the philosophy.</p>
      
      <h3>The Stack vs The Heap</h3>
      <p>Think of stack memory as automatic—it comes and goes with function calls. Heap memory is manual—you control its lifetime.</p>
      
      <pre><code class="language-c">// Stack allocation - automatic cleanup
void stack_example() {
    int local_array[100];  // Lives on stack
    // Automatically freed when function returns
}

// Heap allocation - manual control
void heap_example() {
    int *dynamic = malloc(100 * sizeof(int));
    if (!dynamic) return;  // Always check!
    
    // ... use the memory ...
    
    free(dynamic);  // Your responsibility
    dynamic = NULL; // Prevent use-after-free
}</code></pre>

      <h3>The Rule of Ownership</h3>
      <p>Every allocated block should have exactly one owner. When ownership transfers, document it. When ownership is shared, use reference counting:</p>
      
      <div class="math">\\text{refcount} > 0 \\implies \\text{memory valid}</div>
      
      <p>This simple invariant prevents most memory bugs.</p>
    `,
    tags: ["c", "systems", "memory"]
  },
  {
    id: 3,
    title: "On Creative Constraints",
    date: "November 2025",
    excerpt: "Why limitations breed innovation...",
    content: `
      <p>There's a paradox in creative work: unlimited freedom often produces mediocre results, while constraints spark innovation.</p>
      
      <p>When I started making music, having only a basic DAW and a few plugins forced me to understand synthesis deeply. When I learned C, the absence of garbage collection taught me to think about resource lifetimes.</p>
      
      <h3>The Mathematics of Constraint</h3>
      <p>Consider the search space of possible solutions. Without constraints, it's effectively infinite:</p>
      
      <div class="math">|S_{\\text{unconstrained}}| \\to \\infty</div>
      
      <p>With constraints, we prune this space dramatically:</p>
      
      <div class="math">|S_{\\text{constrained}}| = |S| \\cap C_1 \\cap C_2 \\cap ... \\cap C_n</div>
      
      <p>The reduced space is navigable. We can explore it thoroughly rather than wandering aimlessly through infinite possibilities.</p>
      
      <p>This is why hackathons produce surprisingly good work in 48 hours, why sonnets have 14 lines, and why the best code often emerges from tight performance budgets.</p>
    `,
    tags: ["creativity", "philosophy"]
  }
];

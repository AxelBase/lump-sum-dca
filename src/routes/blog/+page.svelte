<!-- src/routes/blog/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';

  const posts = [
    { 
      href: '/blog/posts/post1', 
      title: 'Lump Sum vs DCA: Core Concepts Explained', 
      description: 'Understand the fundamental differences between investing your full amount at once versus spreading purchases over time, and why both strategies matter in cryptocurrency markets.' 
    },
    { 
      href: '/blog/posts/post2', 
      title: 'How Historical Price Data Powers the Comparison', 
      description: 'A look at how the tool fetches daily closing prices from CoinGecko and uses them to simulate real past investment outcomes — all processed entirely in your browser.' 
    },
    { 
      href: '/blog/posts/post3', 
      title: 'Simulating Lump Sum: One Big Buy at the Start', 
      description: 'See exactly how the calculator determines your final portfolio value when investing the entire amount on the chosen start date, including growth percentage calculation.' 
    },
    { 
      href: '/blog/posts/post4', 
      title: 'Dollar-Cost Averaging: Mechanics and Interval Logic', 
      description: 'Learn how the tool evenly divides your investment across the selected interval (daily, weekly, monthly) and accumulates coins over time using historical prices.' 
    },
    { 
      href: '/blog/posts/post5', 
      title: 'Reading and Interpreting the Growth Charts', 
      description: 'How to understand the side-by-side line charts: what the curves represent, how DCA smooths volatility compared to Lump Sum, and what crossover points mean.' 
    },
    { 
      href: '/blog/posts/post6', 
      title: 'Why Results Differ: Market Conditions & Timing', 
      description: 'Explore the scenarios where Lump Sum tends to outperform (steady uptrends) versus when DCA reduces regret (sharp drops or sideways markets).' 
    },
    { 
      href: '/blog/posts/post7', 
      title: 'Tool Limitations and Responsible Use', 
      description: 'Important caveats: past performance is never a guarantee, API data availability, date range constraints, and why this is an educational tool — not financial advice.' 
    }
  ];
</script>

<svelte:head>
  <title>Blog | Crypto Lump Sum vs DCA Insights</title>
  <meta name="description" content="Educational articles explaining how the Lump Sum vs DCA cryptocurrency investment comparer works, how to read results, and what influences strategy performance." />
</svelte:head>

<div class="container fade-in blog-index">
  <header class="blog-header">
    <h1><i class="bi bi-journal-richtext"></i> Blog: Crypto Lump Sum vs DCA Insights</h1>
    <p class="subtitle">
      In-depth explanations of how the client-side investment strategy comparer works, how it simulates historical outcomes, and how to interpret results for educational purposes. 
      All calculations happen in your browser using public historical price data.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post}
      <a href="{base}{post.href}" class="card post-card">
        <div class="card-body">
          <h2 class="post-title">{post.title}</h2>
          <p class="post-description">{post.description}</p>
          <span class="read-more">Read Article →</span>
        </div>
      </a>
    {/each}
  </div>
</div>

<style>
  .blog-index {
    padding: 3rem 1rem 6rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .blog-header {
    text-align: center;
    margin-bottom: 4rem;
    padding-bottom: 2.5rem;
    border-bottom: 1px solid rgba(31, 52, 56, 0.12);
  }

  .blog-header h1 {
    font-size: 3rem;
    font-weight: 700;
    color: var(--brand-color);
    margin: 0 0 1.2rem;
    line-height: 1.15;
  }

  .blog-header h1 i {
    color: var(--brand-accent);
    margin-right: 0.6rem;
    font-size: 3.2rem;
    vertical-align: -0.15em;
  }

  .subtitle {
    font-size: 1.15rem;
    color: var(--brand-color);
    opacity: 0.85;
    max-width: 780px;
    margin: 0 auto;
    line-height: 1.75;
  }

  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  .post-card {
    text-decoration: none;
    display: block;
    height: 100%;
    border-radius: 25px;
    overflow: hidden;
    transition: var(--transition-smooth);
    background: var(--white);
  }

  .post-card:hover {
    transform: translateY(-8px) scale(1.015);
    box-shadow: 0 20px 40px rgba(31, 52, 56, 0.14);
  }

  .post-card .card-body {
    padding: 2rem 1.8rem;
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .post-title {
    font-size: 1.45rem;
    font-weight: 600;
    color: var(--brand-color);
    margin: 0 0 1rem;
    line-height: 1.35;
  }

  .post-description {
    flex-grow: 1;
    font-size: 1.02rem;
    color: var(--brand-color);
    opacity: 0.8;
    line-height: 1.65;
    margin-bottom: 1.4rem;
  }

  .read-more {
    display: inline-flex;
    align-items: center;
    color: var(--brand-accent);
    font-weight: 600;
    font-size: 1rem;
    transition: var(--transition-smooth);
  }

  .read-more::after {
    content: '→';
    margin-left: 0.5rem;
    font-size: 1.1rem;
    transition: var(--transition-smooth);
  }

  .post-card:hover .read-more {
    color: var(--brand-light);
  }

  .post-card:hover .read-more::after {
    transform: translateX(6px);
  }

  @media (max-width: 768px) {
    .blog-header h1 {
      font-size: 2.4rem;
    }

    .posts-grid {
      gap: 1.6rem;
    }

    .post-card .card-body {
      padding: 1.6rem;
    }
  }
</style>
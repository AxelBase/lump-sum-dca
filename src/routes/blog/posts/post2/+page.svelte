<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>How Historical Price Data Powers the Comparison | Crypto Strategy Insights</title>
  <meta name="description" content="Discover how the Lump Sum vs DCA comparer fetches daily cryptocurrency prices from CoinGecko and uses them to run accurate historical simulations directly in your browser." />
  <meta property="og:title" content="How Historical Price Data Powers the Comparison | Crypto Strategy Insights" />
  <meta property="og:description" content="Discover how the Lump Sum vs DCA comparer fetches daily cryptocurrency prices from CoinGecko and uses them to run accurate historical simulations directly in your browser." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>How Historical Price Data Powers the Comparison</p>
  </div>

  <article class="prose">
    <h1>How Historical Price Data Powers the Comparison</h1>
    
    <p class="post-meta">Published: November 5, 2025</p>
    
    <p>The accuracy of any investment strategy simulator depends entirely on the quality and granularity of the price data it uses. This tool relies on CoinGecko's free public API to retrieve daily closing prices for major cryptocurrencies such as Bitcoin, Ethereum, and others. The data is fetched only when you submit your parameters and is processed entirely on your device—no information leaves your browser.</p>
    
    <p>CoinGecko returns an array of timestamp-price pairs covering the exact date range you selected. The tool converts these into a simple lookup table where each date maps to its corresponding USD closing price. This map becomes the foundation for both Lump Sum and Dollar-Cost Averaging calculations.</p>
    
    <h2>Why Daily Prices?</h2>
    <p>Daily granularity strikes a good balance between precision and practicality. It captures meaningful price movements without the noise of minute-by-minute fluctuations that most long-term investors do not act on. For weekly or monthly DCA intervals, the tool selects the price closest to your scheduled buy date, with a small forward bias to handle weekends or missing data points.</p>
    
    <h3>How the Tool Handles Edge Cases</h3>
    <ul>
      <li>If a requested date has no exact price (for example, due to API gaps), it looks forward up to seven days for the nearest available value.</li>
      <li>Start and end dates are normalized to midnight UTC to ensure consistency across time zones.</li>
      <li>All prices are in USD to keep comparisons fair and straightforward.</li>
    </ul>
    
    <p>Because everything runs client-side, there is no rate-limit concern beyond CoinGecko's public API guidelines. Results appear almost instantly once the data arrives, and you can experiment with different time frames without delay.</p>
    
    <h2>Transparency and Trust</h2>
    <p>The tool does not store or cache your queries on any server. Each simulation is independent and repeatable as long as the same parameters are used and CoinGecko data remains available. This approach ensures privacy while still delivering realistic historical what-if scenarios that help users understand strategy behavior across different market cycles.</p>
    
    <p class="italic-note">Next in the series: a step-by-step breakdown of how the Lump Sum calculation is performed using this price data.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 820px;
    margin: 0 auto;
    padding: 2.5rem 1rem 5rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-bottom: 2rem;
    font-size: 0.95rem;
    color: var(--brand-color);
    opacity: 0.8;
  }

  .breadcrumbs a {
    color: var(--brand-accent);
    text-decoration: none;
    font-weight: 500;
  }

  .breadcrumbs a:hover {
    text-decoration: underline;
    color: var(--brand-light);
  }

  .breadcrumbs span {
    color: var(--brand-color);
    opacity: 0.6;
  }

  .prose {
    line-height: 1.85;
    color: var(--brand-color);
  }

  .prose .post-meta {
    font-size: 0.92rem;
    color: var(--brand-color);
    opacity: 0.7;
    margin-bottom: 2.2rem;
    padding-bottom: 1.2rem;
    border-bottom: 1px solid rgba(31, 52, 56, 0.12);
  }

  .prose h1 {
    font-size: 2.6rem;
    font-weight: 700;
    color: var(--brand-color);
    margin-bottom: 0.8rem;
    line-height: 1.2;
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    color: var(--brand-color);
    margin: 3rem 0 1.2rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(61, 225, 187, 0.18);
  }

  .prose h3 {
    font-size: 1.55rem;
    font-weight: 600;
    color: var(--brand-light);
    margin: 2.2rem 0 1rem;
  }

  .prose p {
    margin-bottom: 1.4rem;
    font-size: 1.05rem;
  }

  .prose ul {
    list-style: none;
    padding-left: 1.8rem;
    margin: 1.4rem 0;
  }

  .prose ul li {
    position: relative;
    margin-bottom: 0.9rem;
    padding-left: 1.6rem;
  }

  .prose ul li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--brand-accent);
    font-weight: 600;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--brand-color);
    opacity: 0.75;
    text-align: center;
    margin: 3.5rem 0 1rem;
    font-size: 1.02rem;
    border-top: 1px dashed rgba(61, 225, 187, 0.3);
    padding-top: 1.5rem;
  }
</style>
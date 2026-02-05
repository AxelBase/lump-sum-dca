<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Tool Limitations and Responsible Use | Crypto Strategy Insights</title>
  <meta name="description" content="Important limitations of the Lump Sum vs DCA comparer, including past performance caveats, data constraints, and why this educational tool should never replace professional financial advice." />
  <meta property="og:title" content="Tool Limitations and Responsible Use | Crypto Strategy Insights" />
  <meta property="og:description" content="Important limitations of the Lump Sum vs DCA comparer, including past performance caveats, data constraints, and why this educational tool should never replace professional financial advice." />
  <meta property="og:url" content="{base}/blog/posts/post7" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Tool Limitations and Responsible Use</p>
  </div>

  <article class="prose">
    <h1>Tool Limitations and Responsible Use</h1>
    
    <p class="post-meta">Published: January 25, 2026</p>
    
    <p>This comparer is an educational utility designed to illustrate historical what-if scenarios for Lump Sum and Dollar-Cost Averaging strategies in cryptocurrency. It uses publicly available historical price data to show what would have happened if you had invested in the past. It does not predict future performance and should never be used as the basis for actual investment decisions.</p>
    
    <p>Past performance is not indicative of future results. Markets evolve, influenced by regulation, technology, adoption, and macroeconomic factors that may differ significantly from historical periods. A strategy that worked well in one bull cycle may fail in another due to changed conditions.</p>
    
    <h2>Data and Technical Constraints</h2>
    <p>The tool depends on CoinGecko's free API, which provides daily prices but may have occasional gaps, especially for less liquid assets or very old dates. Results are limited to available data and use approximations for missing prices or non-trading days. Very short periods or extreme future dates will not produce meaningful output.</p>
    
    <h3>Other Important Caveats</h3>
    <ul>
      <li>No fees, slippage, or taxes are modeled—real-world investing incurs these costs.</li>
      <li>Only USD prices are used; fiat or stablecoin pairs behave differently.</li>
      <li>The simulation assumes instant buys at closing prices, ignoring intraday volatility.</li>
      <li>Cryptocurrency investments carry high risk of total loss.</li>
    </ul>
    
    <p>This tool exists to help users understand strategy mechanics and historical tendencies in a safe, private environment. It is not financial advice, investment recommendation, or a substitute for professional guidance. Always conduct your own research, consider your financial situation, and consult qualified advisors before investing.</p>
    
    <h2>How to Use It Responsibly</h2>
    <p>Treat the results as learning examples. Test a wide range of periods and assets to build intuition about volatility and timing. Focus on long-term patterns rather than cherry-picking favorable windows. Use the insights to inform broader decision-making, not to justify specific trades.</p>
    
    <p class="italic-note">Thank you for exploring this series. We hope it has helped clarify how Lump Sum and Dollar-Cost Averaging behave in cryptocurrency markets.</p>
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
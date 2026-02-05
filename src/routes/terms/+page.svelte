<!-- src/routes/terms/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Crypto Lump Sum vs DCA Comparer</title>
  <meta name="description" content="Review the terms of use for the Crypto Lump Sum vs DCA Comparer – an educational, client-side simulation tool with no warranties or financial advice." />
  <meta property="og:title" content="Terms and Conditions | Crypto Lump Sum vs DCA Comparer" />
  <meta property="og:description" content="Review the terms of use for the Crypto Lump Sum vs DCA Comparer – an educational, client-side simulation tool with no warranties or financial advice." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 10, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Crypto Lump Sum vs DCA Comparer</strong> (the “Tool”), you agree to be bound by these Terms and Conditions. If you do not agree, you must not use the Tool. These terms constitute a legally binding agreement between you and the operators of the Tool.</p>

    <h2>2. Nature of the Tool</h2>
    <p>The Tool is a <strong>free, client-side, educational utility</strong> that simulates historical performance of lump sum versus dollar-cost averaging strategies using publicly available cryptocurrency price data from CoinGecko. All processing occurs in your browser. <strong>No account, login, or personal information is required or collected</strong>.</p>

    <h2>3. No Financial Advice</h2>
    <p>The Tool is provided <strong>for informational and educational purposes only</strong>. It is <strong>not</strong> investment advice, financial advice, a recommendation to buy, sell, or hold any cryptocurrency, or a prediction of future performance. Past performance shown in simulations <strong>does not indicate future results</strong>. Cryptocurrency investments carry <strong>high risk of total loss</strong>. You are solely responsible for any decisions you make based on the Tool’s output.</p>

    <h2>4. Accuracy & Reliability Disclaimer</h2>
    <p>We strive for accurate simulations but make <strong>no warranties</strong> regarding:</p>
    <ul>
      <li>The completeness, timeliness, or correctness of CoinGecko price data</li>
      <li>The absence of API errors, rate limits, or downtime</li>
      <li>The suitability of results for any purpose</li>
      <li>Absence of bugs, calculation errors, or rounding issues</li>
    </ul>
    <p>The Tool is provided <strong>“as is”</strong> and <strong>“as available”</strong> without any express or implied warranties.</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from your use of (or inability to use) the Tool, even if advised of the possibility of such damages. This includes, but is not limited to, loss of profits, data, goodwill, or investment losses.</p>

    <h2>6. Prohibited Use</h2>
    <p>You may not use the Tool to:</p>
    <ul>
      <li>Violate any applicable law or regulation</li>
      <li>Attempt to reverse-engineer, scrape, or overload the CoinGecko API via our interface</li>
      <li>Misrepresent the Tool’s output as professional financial advice</li>
    </ul>

    <h2>7. Third-Party Data</h2>
    <p>The Tool relies on CoinGecko’s public API. Your use is also subject to <a href="https://www.coingecko.com/en/api_terms" target="_blank" rel="noopener noreferrer">CoinGecko’s terms</a>. We are not responsible for changes, downtime, or restrictions imposed by third parties.</p>

    <h2>8. Changes to Terms</h2>
    <p>We may update these Terms at any time. Continued use after posting revised terms constitutes acceptance. Check this page periodically.</p>

    <h2>9. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the Tool operator resides, without regard to conflict-of-law principles.</p>

    <h2>10. Contact</h2>
    <p>For questions about these Terms, use the contact form on the website (no personal data required).</p>

    <p class="italic-note"><strong>Use the Tool responsibly and at your own risk.</strong> It exists solely to help you explore historical patterns — never as a substitute for professional financial guidance.</p>
  </article>
</div>

<style>
  /* Identical style block as used in Privacy Policy – copy from above or keep consistent */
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
  }

  .prose h2 {
    font-size: 1.95rem;
    font-weight: 600;
    color: var(--brand-color);
    margin: 3rem 0 1.2rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(61, 225, 187, 0.18);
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
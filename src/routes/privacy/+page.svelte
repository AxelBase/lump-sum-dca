<!-- src/routes/privacy/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Crypto Lump Sum vs DCA Comparer</title>
  <meta name="description" content="Read our privacy policy explaining why the Crypto Lump Sum vs DCA Comparer collects absolutely no personal data and operates entirely in your browser." />
  <meta property="og:title" content="Privacy Policy | Crypto Lump Sum vs DCA Comparer" />
  <meta property="og:description" content="Read our privacy policy explaining why the Crypto Lump Sum vs DCA Comparer collects absolutely no personal data and operates entirely in your browser." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 10, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Crypto Lump Sum vs DCA Comparer</strong>, a completely client-side web utility that allows users to compare historical outcomes of lump sum investing versus dollar-cost averaging strategies for cryptocurrencies. We are deeply committed to user privacy and operate on a strict <strong>zero-data-collection</strong> model. Because the entire application runs in your browser, <strong>we never collect, store, transmit, or process any personal information</strong>. This Privacy Policy explains our practices in clear detail so you can use the tool with complete confidence.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>The tool is intentionally designed to leave no trace of your activity. We do not collect or have access to:</p>
    <ul>
      <li><strong>Personal Identifiable Information (PII)</strong>: Names, email addresses, wallet addresses, phone numbers, or any other identifying details.</li>
      <li><strong>Financial or Investment Data</strong>: Investment amounts, chosen cryptocurrencies, start/end dates, intervals, or simulation results you enter are processed locally and never leave your device.</li>
      <li><strong>Technical or Usage Data</strong>: IP addresses, browser fingerprints, device types, operating systems, screen resolutions, or geolocation information.</li>
      <li><strong>Analytics or Tracking Data</strong>: We do not use Google Analytics, Matomo, Hotjar, cookies, pixels, beacons, or any third-party tracking scripts.</li>
    </ul>
    <p>All computations, API calls to CoinGecko, and chart rendering occur entirely within your browser. Nothing is sent to us or any server we control.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the Crypto Lump Sum vs DCA Comparer:</p>
    <ul>
      <li><strong>Input & Simulation</strong>: You enter parameters (crypto, amount, dates, interval) into the form. JavaScript fetches historical price data directly from CoinGecko’s public API and performs all calculations client-side.</li>
      <li><strong>No Server Interaction</strong>: We do not host any backend. No logs, no databases, no session tracking.</li>
      <li><strong>Browser Storage</strong>: The browser may temporarily hold your form inputs during the current session (standard HTML form behavior). Refreshing or closing the tab clears everything. We do not use localStorage, sessionStorage, or IndexedDB to persist data.</li>
    </ul>
    <p>This architecture guarantees <strong>maximum privacy</strong> — your simulation data never exists anywhere except on your screen and in your browser’s temporary memory.</p>

    <h2>4. Third-Party Services</h2>
    <p>The only external service used is CoinGecko’s public API for historical price data. CoinGecko receives only the API request parameters (crypto ID, timestamp range) that are necessary to return price information — no personal identifiers are included. We do not use any advertising networks, analytics providers, or other data-collecting third parties.</p>

    <h2>5. Cookies and Tracking Technologies</h2>
    <p>We use <strong>no cookies</strong>, no tracking pixels, no fingerprinting scripts, and no similar technologies. Your visit is completely <strong>anonymous and stateless</strong>.</p>

    <h2>6. Security Considerations</h2>
    <p>Although we collect nothing, we recommend basic security practices:</p>
    <ul>
      <li>Use a modern, updated browser with strong privacy settings.</li>
      <li>Avoid public or shared devices when entering sensitive parameters.</li>
      <li>Be aware that screenshots or screen recordings capture visible data.</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The tool is not directed to children under 13. We do not knowingly collect data from children.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy occasionally. Updates will appear here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <h2>9. Contact</h2>
    <p>For questions about this policy, reach out via the contact form on the site (no personal data required).</p>

    <p class="italic-note"><strong>Your privacy is our default setting.</strong> By using the Crypto Lump Sum vs DCA Comparer, you acknowledge and agree to this zero-collection approach.</p>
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
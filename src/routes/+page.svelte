<script>
  import { base } from '$app/paths';
  
  let crypto = 'bitcoin';
  let amount = 1000;
  
  let startDate = new Date(Date.now() - 365*24*60*60*1000).toISOString().split('T')[0];
  let endDate = new Date().toISOString().split('T')[0];
  let interval = 'weekly';
  
  const coinMinDates = {
    bitcoin: '2010-07-17',
    ethereum: '2015-08-07',
    solana: '2020-03-16'
  };
  
  const maxEndDate = new Date().toISOString().split('T')[0];
  $: minStartDate = coinMinDates[crypto] || '2010-01-01';
  
  $: {
    if (startDate < minStartDate) startDate = minStartDate;
    if (endDate > maxEndDate) endDate = maxEndDate;
    if (endDate < startDate) endDate = startDate;
  }
</script>

<svelte:head>
  <title>Crypto Lump Sum vs DCA Comparer – Historical Strategy Simulator</title>
  <meta name="description" content="Compare historical performance of Lump Sum vs Dollar-Cost Averaging for Bitcoin, Ethereum, and Solana using real CoinGecko price data. 100% client-side, private, educational tool – no data collected." />
  <meta name="keywords" content="lump sum vs dca, crypto dca calculator, bitcoin dca, ethereum lump sum, crypto investment simulator, dollar cost averaging vs lump sum, historical crypto performance" />
  
  <!-- Open Graph / Social Sharing -->
  <meta property="og:title" content="Crypto Lump Sum vs DCA Comparer – See What Would Have Happened" />
  <meta property="og:description" content="A free, browser-based tool that simulates past investment outcomes for cryptocurrencies using real historical prices. Educational only – not financial advice." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- Add your actual OG image path -->
  <meta property="og:site_name" content="Crypto Lump Sum vs DCA Comparer" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Crypto Lump Sum vs DCA Comparer – Historical Strategy Simulator" />
  <meta name="twitter:description" content="Visualize how Lump Sum vs DCA would have performed in crypto markets. Client-side, private, no sign-up required." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Canonical -->
  <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="container mt-5 pt-4">
  <div class="row justify-content-center">
    <div class="col-lg-6">
      <div class="text-center mb-5">
        <h1 class="display-5 fw-bold" style="color: var(--brand-color)">Strategy Comparer</h1>
        <p class="text-muted">Analyze your gains: Lump Sum vs. DCA</p>
      </div>

      <form action="{base}/results" method="GET" class="card p-5 mb-5">
        <div class="mb-4">
          <label for="crypto" class="form-label fw-bold">Select Cryptocurrency</label>
          <select id="crypto" name="crypto" bind:value={crypto} class="form-select">
            <option value="bitcoin">BTC (Bitcoin)</option>
            <option value="ethereum">ETH (Ethereum)</option>
            <option value="solana">SOL (Solana)</option>
          </select>
        </div>

        <div class="mb-4">
          <label for="amount" class="form-label fw-bold">Total Investment (USD)</label>
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0" style="border-radius: 15px 0 0 15px;">$</span>
            <input id="amount" name="amount" type="number" bind:value={amount} min="1" class="form-control border-start-0" required />
          </div>
        </div>

        <div class="row">
          <div class="col-md-6 mb-4">
            <label for="startDate" class="form-label fw-bold">Start Date</label>
            <input id="startDate" name="start" type="date" bind:value={startDate} class="form-control" min={minStartDate} max={maxEndDate} required />
          </div>
          <div class="col-md-6 mb-4">
            <label for="endDate" class="form-label fw-bold">End Date</label>
            <input id="endDate" name="end" type="date" bind:value={endDate} class="form-control" min={minStartDate} max={maxEndDate} required />
          </div>
        </div>

        <div class="mb-4">
          <label for="interval" class="form-label fw-bold">DCA Frequency</label>
          <select id="interval" name="interval" bind:value={interval} class="form-select">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <button type="submit" class="btn btn-primary w-100 py-3 mt-2 fs-5 shadow">
          Calculate Performance
        </button>
      </form>
    </div>
  </div>

<!-- About Section -->
<section id="about" class="py-5 my-5 text-center">
  <div class="container">
    <h2 class="fw-bold mb-4" style="color: var(--brand-color);">About the Crypto Lump Sum vs DCA Comparer</h2>
    
    <p class="lead text-muted mx-auto mb-5" style="max-width: 820px; line-height: 1.8;">
      The Crypto Lump Sum vs DCA Comparer is a 100% client-side, privacy-first educational tool designed to help cryptocurrency enthusiasts understand the historical differences between two classic investment strategies: <strong>Lump Sum</strong> (investing the entire amount at once on a chosen start date) and <strong>Dollar-Cost Averaging (DCA)</strong> (spreading the same total amount across regular intervals over time).
    </p>

    <p class="mb-4" style="max-width: 820px; margin: 0 auto; font-size: 1.1rem; line-height: 1.75;">
      Cryptocurrency markets are known for extreme volatility — massive bull runs followed by sharp corrections. Timing matters enormously. A single large purchase can capture huge upside in a strong trend or suffer painful drawdowns if entered near a peak. Spreading buys over time smooths entry prices, buying more coins when prices dip and fewer when they rise, potentially reducing regret in uncertain markets.
    </p>

    <p class="mb-4" style="max-width: 820px; margin: 0 auto; font-size: 1.1rem; line-height: 1.75;">
      This tool lets you replay history using real daily closing prices fetched directly from CoinGecko’s free public API. You choose the cryptocurrency (Bitcoin, Ethereum, Solana, and more), total investment amount, start date, end date, and DCA interval (daily, weekly, monthly). The simulation runs instantly in your browser — <strong>no account, no login, no data sent anywhere</strong>.
    </p>

    <p class="mb-4" style="max-width: 820px; margin: 0 auto; font-size: 1.1rem; line-height: 1.75;">
      Results appear as side-by-side growth charts (blue for Lump Sum, green for DCA), final portfolio values, percentage growth figures, and a clear summary of which strategy would have performed better in that specific historical window. The purpose is purely educational: to help you build intuition about market timing, volatility, and the power of compounding over different periods and conditions.
    </p>

    <p class="mb-5" style="max-width: 820px; margin: 0 auto; font-size: 1.1rem; line-height: 1.75; font-style: italic; opacity: 0.9;">
      Important: This is <strong>not financial advice</strong>. Past performance does not predict future results. Cryptocurrencies are high-risk assets. Always do your own research and consider consulting a qualified financial advisor before investing real money.
    </p>

    <p class="text-muted" style="font-size: 0.95rem;">
      Built for transparency and privacy — all calculations happen locally. Enjoy exploring history without any tracking or data collection.
    </p>
  </div>
</section>

<!-- How to Use Section -->
<section id="how-to-use" class="py-5 my-5 bg-white rounded-5 p-5 shadow-sm">
  <div class="container">
    <h2 class="fw-bold mb-5 text-center" style="color: var(--brand-color);">How to Use the Comparer</h2>
    
    <div class="row g-4 justify-content-center">
      <div class="col-md-4">
        <div class="p-4 border rounded-4 h-100 d-flex flex-column" style="background: rgba(61,225,187,0.03); border-color: rgba(61,225,187,0.3);">
          <h4 class="fw-bold mb-3" style="color: var(--brand-accent);">1. Choose Your Asset</h4>
          <p class="text-muted mb-0 flex-grow-1">
            Start by selecting a cryptocurrency from the dropdown — Bitcoin (BTC), Ethereum (ETH), Solana (SOL), or others. This determines which historical price series the tool will load from CoinGecko. Different assets behave very differently across market cycles, so experimenting with several gives broader insight.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded-4 h-100 d-flex flex-column" style="background: rgba(61,225,187,0.03); border-color: rgba(61,225,187,0.3);">
          <h4 class="fw-bold mb-3" style="color: var(--brand-accent);">2. Set Your Parameters</h4>
          <p class="text-muted mb-0 flex-grow-1">
            Enter the total investment amount in USD, pick a realistic start date and end date (any historical window with available data), and choose your preferred DCA interval: daily, weekly, or monthly. The wider the date range, the more market cycles you’ll see — shorter ranges highlight timing sensitivity.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded-4 h-100 d-flex flex-column" style="background: rgba(61,225,187,0.03); border-color: rgba(61,225,187,0.3);">
          <h4 class="fw-bold mb-3" style="color: var(--brand-accent);">3. Compare & Analyze</h4>
          <p class="text-muted mb-0 flex-grow-1">
            Click “Compare Strategies” and wait a moment while historical prices load and calculations run (all in your browser). You’ll see two growth charts, final portfolio values, percentage returns for both approaches, and a summary telling you which strategy would have won in that period — and by how much. Use the results to explore patterns across different market conditions.
          </p>
        </div>
      </div>
    </div>

    <div class="text-center mt-5">
      <p class="text-muted fst-italic" style="max-width: 700px; margin: 0 auto;">
        Pro tip: Try the same amount and dates on multiple cryptocurrencies and intervals to see how volatility and trend strength influence the outcome. Remember — this is history, not a forecast.
      </p>
    </div>
  </div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-5 my-5 mb-5 pb-5">
  <div class="container">
    <h2 class="fw-bold text-center mb-5" style="color: var(--brand-color);">Frequently Asked Questions</h2>

    <div class="accordion accordion-flush" id="faqAccordion">
      <div class="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
            What is the difference between Lump Sum and DCA?
          </button>
        </h2>
        <div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            Lump Sum means investing your entire amount on the start date — you get full exposure immediately. DCA divides the same total into equal parts and buys regularly (daily, weekly, monthly). Lump Sum usually wins in strong uptrends; DCA often reduces risk and average cost in volatile or declining periods.
          </div>
        </div>
      </div>

      <div class="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
            Is this tool giving financial advice?
          </button>
        </h2>
        <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            No. This is purely an educational simulator showing what <strong>would have happened</strong> in the past using real historical prices. It does not predict future performance, recommend buys/sells, or constitute investment advice. Crypto is high-risk; always do your own research.
          </div>
        </div>
      </div>

      <div class="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
            Where does the price data come from?
          </button>
        </h2>
        <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            Historical daily closing prices are fetched directly from CoinGecko’s free public API at the moment you submit your parameters. The request is made from your browser — no data goes through our servers (we have none).
          </div>
        </div>
      </div>

      <div class="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
            Is my data private? Do you track anything?
          </button>
        </h2>
        <div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            Yes — 100% private. We collect <strong>zero</strong> personal data, usage stats, IP addresses, or inputs. Everything stays in your browser. No cookies, no analytics, no server-side logging. See our <a href="{base}/privacy" class="text-decoration-underline">Privacy Policy</a> for full details.
          </div>
        </div>
      </div>

      <div class="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
            Why do results sometimes surprise me?
          </button>
        </h2>
        <div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            Crypto is volatile. Lump Sum captures full upside in bull markets but suffers big drawdowns near peaks. DCA averages out entries, often performing better during corrections or sideways periods. Results depend entirely on the specific historical window you choose — there is no universal “winner.”
          </div>
        </div>
      </div>

      <div class="accordion-item border-0 shadow-sm rounded-4 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed fw-bold px-4 py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
            Can I use this for other assets or time frames?
          </button>
        </h2>
        <div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body px-4 pb-4 text-muted">
            Currently supported assets are major coins with good CoinGecko coverage (BTC, ETH, SOL, etc.). You can choose any historical date range with available data — longer periods (5+ years) show more cycles, shorter ones highlight timing risk. Experiment freely.
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
</div>
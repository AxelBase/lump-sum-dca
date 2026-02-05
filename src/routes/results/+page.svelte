<script>
  import { base } from '$app/paths';
  import { onMount, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { fade, scale } from 'svelte/transition';
  import Chart from 'chart.js/auto';
  import { compareStrategies } from '$lib/strategy-comparer';

  let loading = true;
  let error = null;
  let results = null;

  let lumpCanvas;
  let dcaCanvas;
  let lumpChart;
  let dcaChart;

  // Chart configuration constants to maintain the theme
  const chartColors = {
    primary: '#1F3438',
    accent: '#3de1bb',
    grid: 'rgba(31, 52, 56, 0.05)'
  };

  onMount(async () => {
    if (!browser) return;

    const q = new URLSearchParams(window.location.search);

    try {
      results = await compareStrategies(
        q.get('crypto'),
        Number(q.get('amount')),
        q.get('start'),
        q.get('end'),
        q.get('interval')
      );
    } catch (e) {
      error = e.message || 'Failed to compute results.';
    } finally {
      loading = false;
    }

    if (!results) return;

    await tick();

    lumpChart?.destroy();
    dcaChart?.destroy();

    if (!lumpCanvas || !dcaCanvas) return;

    const createGradient = (ctx) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 300);
      gradient.addColorStop(0, 'rgba(61, 225, 187, 0.2)');
      gradient.addColorStop(1, 'rgba(61, 225, 187, 0)');
      return gradient;
    };

    const commonOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#888' } },
        y: { grid: { color: chartColors.grid }, ticks: { color: '#888' } }
      },
      interaction: { intersect: false, mode: 'index' }
    };

    lumpChart = new Chart(lumpCanvas, {
      type: 'line',
      data: {
        labels: results.lumpSum.chartData.dates,
        datasets: [{
          label: 'Portfolio Value ($)',
          data: results.lumpSum.chartData.values,
          borderColor: chartColors.primary,
          backgroundColor: createGradient(lumpCanvas.getContext('2d')),
          fill: true,
          tension: 0.4,
          pointRadius: 0
        }]
      },
      options: commonOptions
    });

    dcaChart = new Chart(dcaCanvas, {
      type: 'line',
      data: {
        labels: results.dca.chartData.dates,
        datasets: [{
          label: 'Portfolio Value ($)',
          data: results.dca.chartData.values,
          borderColor: chartColors.accent,
          backgroundColor: createGradient(dcaCanvas.getContext('2d')),
          fill: true,
          tension: 0.4,
          pointRadius: 0
        }]
      },
      options: commonOptions
    });
  });
</script>

<div class="container mt-5 pt-4">
  {#if loading}
    <div class="loading-container text-center py-5" in:fade>
      <div class="spinner-bubble mx-auto mb-3"></div>
      <h3 class="fw-bold" style="color: var(--brand-color)">Crunching Data...</h3>
      <p class="text-muted">Analyzing historical price points</p>
    </div>
  {:else if error}
    <div class="alert alert-custom p-4 text-center shadow-sm" in:scale>
      <span class="fs-1">⚠️</span>
      <p class="mt-2 fw-bold">{error}</p>
      <a href="{base}/" class="btn btn-outline-dark rounded-pill mt-2">Try Again</a>
    </div>
  {:else}
    <div class="results-header text-center mb-5" in:fade={{ duration: 600 }}>
      <h1 class="display-6 fw-bold mb-2">Investment Performance</h1>
      <div class="winner-badge mx-auto d-inline-flex align-items-center gap-2 px-4 py-2">
        <span class="fs-4">🏆</span>
        <span><strong>{results.winner}</strong> strategy outperformed by <strong>{results.difference.toFixed(2)}%</strong></span>
      </div>
    </div>

    <div class="row g-4 mb-5">
      <div class="col-lg-6" in:scale={{ delay: 200, start: 0.95 }}>
        <div class="card result-card p-4 h-100 {results.winner === 'Lump Sum' ? 'is-winner' : ''}">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h5 class="text-uppercase ls-wide fw-bold text-muted small mb-1">Lump Sum Strategy</h5>
              <h2 class="fw-bold mb-0">${results.lumpSum.finalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h2>
            </div>
            {#if results.winner === 'Lump Sum'}
              <span class="badge winner-label">Best Result</span>
            {/if}
          </div>
          <div class="chart-container">
            <canvas bind:this={lumpCanvas}></canvas>
          </div>
        </div>
      </div>

      <div class="col-lg-6" in:scale={{ delay: 400, start: 0.95 }}>
        <div class="card result-card p-4 h-100 {results.winner === 'DCA' ? 'is-winner' : ''}">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h5 class="text-uppercase ls-wide fw-bold text-muted small mb-1">DCA Strategy</h5>
              <h2 class="fw-bold mb-0">${results.dca.finalValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h2>
            </div>
            {#if results.winner === 'DCA'}
              <span class="badge winner-label">Best Result</span>
            {/if}
          </div>
          <div class="chart-container">
            <canvas bind:this={dcaCanvas}></canvas>
          </div>
        </div>
      </div>
    </div>

    <div class="text-center pb-5" in:fade={{ delay: 600 }}>
      <a href="{base}/" class="btn btn-primary btn-lg shadow-lg px-5">
        ← Run Another Comparison
      </a>
    </div>
  {/if}
</div>

<style>
  .ls-wide { letter-spacing: 1.5px; }

  /* Loading Animation */
  .spinner-bubble {
    width: 60px;
    height: 60px;
    background: var(--brand-accent);
    border-radius: 50%;
    animation: pulse 1.5s infinite ease-in-out;
  }

  @keyframes pulse {
    0% { transform: scale(0.8); opacity: 0.5; }
    50% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(0.8); opacity: 0.5; }
  }

  .winner-badge {
    background: #e6fcf7;
    color: #1a7d64;
    border-radius: 50px;
    border: 1px solid #c3f3e8;
    font-size: 1.1rem;
  }

  .result-card {
    background: white;
    border-radius: 30px !important;
    border: 2px solid transparent !important;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .result-card.is-winner {
    border-color: var(--brand-accent) !important;
    background: linear-gradient(to bottom, #ffffff, #f7fffb);
  }

  .winner-label {
    background: var(--brand-accent);
    color: var(--brand-color);
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 0.75rem;
    font-weight: 700;
  }

  .chart-container {
    height: 320px;
    margin-top: 1rem;
  }

  .alert-custom {
    background: white;
    border-radius: 25px;
    border: none;
    max-width: 500px;
    margin: 0 auto;
  }

  .btn-primary {
    background-color: var(--brand-color);
    border-radius: 50px;
    font-weight: 600;
  }
</style>
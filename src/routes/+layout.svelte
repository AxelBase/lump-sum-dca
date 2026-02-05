<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  
  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  
  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }
  
  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="custom-navbar sticky-top shadow-sm">
  <nav class="container d-flex justify-content-between align-items-center py-2">
    <div class="d-flex align-items-center gap-4">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px;" class="me-3 logo-hover" />
        <span class="fw-bold fs-3 brand-text">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> Espresso
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Latte
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Double Shot
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Own Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <ul class="d-none d-lg-flex align-items-center gap-5 m-0 list-unstyled">
      <li><a class="nav-link-custom" href="{base}/">Home</a></li>
      <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
      <li><a class="nav-link-custom" href="{base}/#how-to-use">How to Use</a></li>
      <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
      <li><a class="nav-link-custom blog-pill-link" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="py-4 border-top mt-5 custom-footer">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
    <p class="m-0">© {currentYear} <strong>AxelBase</strong> Crypto Lump Sum vs DCA Comparer</p>
    <div class="d-flex gap-4 mt-3 mt-md-0">
      <a href="{base}/privacy" class="text-decoration-none hover-green">Privacy Policy</a>
      <a href="{base}/terms" class="text-decoration-none hover-green">Terms & Conditions</a>
    </div>
  </div>
</footer>

<style>
  :root {
    --brand-main: #1F3438;
    --brand-accent: #3de1bb;
    --brand-light-hover: rgba(61, 225, 187, 0.1);
  }

  .custom-navbar {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    z-index: 1100;
  }

  .brand-text {
    color: var(--brand-main);
    font-family: 'Poppins', sans-serif;
  }

  .logo-hover {
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .logo-hover:hover {
    transform: scale(1.1) rotate(5deg);
  }

  /* Navigation Links */
  .nav-link-custom {
    color: #444;
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  .nav-link-custom:hover {
    color: var(--brand-accent);
  }

  .blog-pill-link {
    background: var(--brand-main);
    color: white !important;
    padding: 6px 18px;
    border-radius: 50px;
  }

  .blog-pill-link:hover {
    background: var(--brand-accent);
    color: var(--brand-main) !important;
  }

  /* Buy Me A Coffee Button */
  .bmac-button {
    background: var(--brand-main);
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .bmac-button:hover {
    background: #2a464b; /* Subtle lighter shade of your green-blue */
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(31, 52, 56, 0.3) !important;
  }

  /* Dropdown Styling */
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 260px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(31, 52, 56, 0.15);
    overflow: hidden;
    border: 1px solid rgba(31, 52, 56, 0.1);
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: #333;
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: var(--brand-light-hover);
    color: var(--brand-main);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--brand-main);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--brand-main);
    border-top: 1px solid #eee;
    justify-content: center !important;
    font-size: 0.9rem;
  }

  /* Footer Styling */
  .custom-footer {
    background: white;
    border-top: 1px solid #eee !important;
  }

  .hover-green:hover {
    color: var(--brand-accent) !important;
  }
</style>
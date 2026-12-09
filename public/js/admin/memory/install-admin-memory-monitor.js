// v3.10.93 — Fills #ramMonitor in admin.html once the page is ready and every 30 s after that,
// and again on the panel's «Refresh» button. No change to admin.js.
function installAdminMemoryMonitor() {
  const container = document.getElementById('ramMonitor');
  if (!container || !window.QNA || typeof window.QNA.renderAdminMemoryMonitor !== 'function') {
    console.warn('[QNA] RAM monitor not installed (container or renderer missing)');
    return;
  }
  const render = () => window.QNA.renderAdminMemoryMonitor(container);
  render();
  setInterval(() => { if (!document.hidden) render(); }, 30000); // v3.13.41 bandwidth: not while hidden (≈0.3 MB each)
  const refreshButton = document.getElementById('btnRefresh');
  if (refreshButton) refreshButton.addEventListener('click', render);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAdminMemoryMonitor);
else installAdminMemoryMonitor();

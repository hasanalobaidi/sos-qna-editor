// v3.13.39 — Fills #bandwidthMonitor in admin.html once the page is ready, every 5 minutes after that (not every
// few seconds — the card itself must not cost bandwidth) and on the panel's «Refresh» button. No change to admin.js.
// One function per file (QNA rule).
function installAdminBandwidthMonitor() {
  const container = document.getElementById('bandwidthMonitor');
  if (!container || !window.QNA || typeof window.QNA.renderAdminBandwidthMonitor !== 'function') {
    console.warn('[QNA] bandwidth monitor not installed (container or renderer missing)');
    return;
  }
  const render = () => { if (!document.hidden) window.QNA.renderAdminBandwidthMonitor(container); };
  render();
  setInterval(render, 5 * 60 * 1000);
  const refreshButton = document.getElementById('btnRefresh');
  if (refreshButton) refreshButton.addEventListener('click', () => window.QNA.renderAdminBandwidthMonitor(container));
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAdminBandwidthMonitor);
else installAdminBandwidthMonitor();

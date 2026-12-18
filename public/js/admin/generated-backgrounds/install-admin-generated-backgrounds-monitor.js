// v3.11.34 — Wiring only: fills #generatedBackgroundsMonitor in admin.html on load, every 60 s, and on
// the panel's «Refresh» button.
function installAdminGeneratedBackgroundsMonitor() {
  const container = document.getElementById('generatedBackgroundsMonitor');
  if (!container || !window.QNA || typeof window.QNA.renderAdminGeneratedBackgroundsMonitor !== 'function') {
    console.warn('[QNA] generated backgrounds monitor not installed (container or renderer missing)');
    return;
  }
  const render = () => window.QNA.renderAdminGeneratedBackgroundsMonitor(container);
  render();
  setInterval(() => { if (!document.hidden) render(); }, 60000); // v3.13.41 bandwidth: not while hidden
  const refreshButton = document.getElementById('btnRefresh');
  if (refreshButton) refreshButton.addEventListener('click', render);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAdminGeneratedBackgroundsMonitor);
else installAdminGeneratedBackgroundsMonitor();

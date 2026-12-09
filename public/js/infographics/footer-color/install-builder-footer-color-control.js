// v3.11.24 — Wiring only: keeps «تذييل قنا» in the builder's background section (every second: template
// changes, panels redrawn, «تلقائي» result after a new background).
function installBuilderFooterColorControl() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.footerColorControlInstalled) return;
  QNA.footerColorControlInstalled = true;
  setInterval(() => { try { QNA.renderBuilderFooterColorControl(); } catch (e) { console.warn('[QNA] footer colour control failed', e); } }, 1000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderFooterColorControl = installBuilderFooterColorControl;
  installBuilderFooterColorControl();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderFooterColorControl;

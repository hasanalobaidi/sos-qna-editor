// v3.11.31 — Wiring only: keeps the background colour swatches / «إزالة صورة الخلفية» in step with the
// applied background (template changes, dropdown, generator, archive) — redrawn every 600 ms (cheap when
// unchanged) and right after the backgrounds dropdown changes.
function installInfographicBackgroundColorControls() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.backgroundColorControlsInstalled) return;
  QNA.backgroundColorControlsInstalled = true;
  const draw = () => {
    try { QNA.renderInfographicBackgroundColorControls(); } catch (error) { console.warn('[QNA] background colours failed', error); }
  };
  document.addEventListener('change', (event) => {
    if (event.target && event.target.id === 'infographicBackgroundSelect') setTimeout(draw, 50);
  });
  setInterval(draw, 600);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBackgroundColorControls = installInfographicBackgroundColorControls;
  installInfographicBackgroundColorControls();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBackgroundColorControls;

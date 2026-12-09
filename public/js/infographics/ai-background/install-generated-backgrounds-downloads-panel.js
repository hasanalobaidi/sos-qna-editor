// v3.11.23 — Wiring only: keeps the generated backgrounds downloads up to date — on every new
// generated / saved background and every second (template changes, panels redrawn).
// v3.11.30 (Hasan): shown as a dropdown with search on the RIGHT panel (render-generated-backgrounds-dropdown.js);
// the v3.11.23 left-panel list is no longer drawn (any box already on the page is hidden). Click outside
// or Escape closes the dropdown.
function installGeneratedBackgroundsDownloadsPanel() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.generatedBackgroundsDownloadsInstalled) return;
  QNA.generatedBackgroundsDownloadsInstalled = true;
  const draw = () => {
    try {
      const old = document.getElementById('qnaGeneratedBackgroundsDownloads');
      if (old) old.hidden = true;
      QNA.renderGeneratedBackgroundsDropdown();
    } catch (error) { console.warn('[QNA] downloads dropdown failed', error); }
  };
  const close = (event) => {
    const box = document.getElementById('qnaGeneratedBackgroundsDropdown');
    const menu = box && box.querySelector('.qna-gen-bg-dd__menu');
    if (!menu || menu.hidden) return;
    if (event.type === 'keydown' ? event.key !== 'Escape' : box.contains(event.target)) return;
    menu.hidden = true;
    box.classList.remove('is-open');
    box.querySelector('.qna-gen-bg-dd__toggle').setAttribute('aria-expanded', 'false');
  };
  document.addEventListener('qna:generated-backgrounds-changed', draw);
  document.addEventListener('mousedown', close);
  document.addEventListener('keydown', close);
  setInterval(draw, 1000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsDownloadsPanel = installGeneratedBackgroundsDownloadsPanel;
  installGeneratedBackgroundsDownloadsPanel();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsDownloadsPanel;

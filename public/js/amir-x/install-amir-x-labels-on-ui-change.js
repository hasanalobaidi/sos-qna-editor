// v3.10.96 — when the editor switches between the Arabic and English UI, relabel the Amir X
// sliders and buttons in place (the panel is not always rebuilt on a UI switch).
window.QNA = window.QNA || {};
window.QNA.installAmirXLabelsOnUiChange = function installAmirXLabelsOnUiChange() {
  if (!document.body || window.QNA._amirXLabelsObserver) return;
  let lastEn = document.body.classList.contains('ui-en');
  const relabel = () => {
    const isEn = document.body.classList.contains('ui-en');
    if (isEn === lastEn) return;
    lastEn = isEn;
    if (typeof window.QNA.getAmirXControlLabels !== 'function') { console.warn('[QNA] getAmirXControlLabels missing'); return; }
    const labels = window.QNA.getAmirXControlLabels();
    const setSliderLabel = (field, text) => {
      const input = document.querySelector(`#amirXTextControls input[data-amir-field="${field}"]`);
      if (!input || !input.parentElement) return;
      input.setAttribute('aria-label', text);
      const first = input.parentElement.firstChild;
      if (first && first.nodeType === 3) first.textContent = text + ' ';
    };
    setSliderLabel('xFontSize', labels.size);
    setSliderLabel('xTextY', labels.position);
    const importBtn = document.getElementById('amirXImportLatest');
    if (importBtn) importBtn.textContent = labels.importLatest;
    const accountLink = document.getElementById('amirXAccountLink');
    if (accountLink) accountLink.textContent = labels.openAccount;
  };
  window.QNA._amirXLabelsObserver = new MutationObserver(relabel);
  window.QNA._amirXLabelsObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
};
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.QNA.installAmirXLabelsOnUiChange());
} else {
  window.QNA.installAmirXLabelsOnUiChange();
}

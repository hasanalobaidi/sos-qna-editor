// v3.11.59 — Hasan (2026-10-20): «صورة الخلفية كاملة» is not offered in the «الجزء السفلي» chooser any more.
// Wiring only: wraps window.QNA.openInfographicBuilderPartChooser (original unchanged) and removes that one tile.
// The part itself stays: a picture background / generated plate still switches the lower area to
// 'base-background' by itself (keep-builder-lower-part-off-image.js), «🗑️ إزالة صورة الخلفية» still resets it,
// and saved infographics that use it reopen as before. Load after install-infographic-builder-blank-tile.js.
function installHideFullBackgroundBaseTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] hide full-background tile: chooser missing'); return; }
  if (original.qnaFullBackgroundHidden) return;
  const wrapped = async function openInfographicBuilderPartChooserWithoutFullBackground(partId) {
    const result = await original.apply(this, arguments);
    if (partId !== 'base') return result;
    const tile = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__tile[data-layout="base-background"]');
    if (tile) tile.remove();
    return result;
  };
  wrapped.qnaFullBackgroundHidden = true;
  wrapped.qnaBlankWrapped = original.qnaBlankWrapped;
  wrapped.qnaAiWrapped = original.qnaAiWrapped;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installHideFullBackgroundBaseTile = installHideFullBackgroundBaseTile;
  installHideFullBackgroundBaseTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installHideFullBackgroundBaseTile;

// v3.11.18 — Wiring only: wraps window.QNA.openInfographicBuilderPartChooser (original unchanged) and
// puts a first tile «⬜ فارغ» in the chooser of every area (العلوي / الأوسط / السفلي).
// Load after install-builder-base-ai-tile.js, so «فارغ» comes before «🪄 توليد صورة الخلفية».
function installInfographicBuilderBlankTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] builder blank tile: chooser missing'); return; }
  if (original.qnaBlankWrapped) return;
  const wrapped = async function openInfographicBuilderPartChooserWithBlank(partId) {
    const result = await original.apply(this, arguments);
    try {
      const grid = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__grid');
      if (!grid || grid.querySelector('.infographic-builder-blank-tile')) return result;
      if (grid.querySelector('.infographic-builder-chooser__empty')) return result; // no designs for this area yet
      const state = window.QNA.getInfographicBuilderState();
      const tile = window.QNA.createInfographicBuilderBlankTile(!state.choices[partId],
        () => window.QNA.chooseInfographicBuilderBlankPart(partId));
      grid.insertBefore(tile, grid.firstChild);
    } catch (error) {
      console.warn('[QNA] builder blank tile failed', error);
    }
    return result;
  };
  wrapped.qnaBlankWrapped = true;
  wrapped.qnaAiWrapped = original.qnaAiWrapped;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderBlankTile = installInfographicBuilderBlankTile;
  installInfographicBuilderBlankTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderBlankTile;

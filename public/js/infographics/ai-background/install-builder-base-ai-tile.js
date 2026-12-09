// v3.10.70 — Wiring only: wraps window.QNA.openInfographicBuilderPartChooser. When the chooser
// of «الجزء السفلي» (area 'base') is open, a first tile «🪄 توليد صورة الخلفية» is added
// (admin only); it opens the generator and, once saved, records the plate as the lower-area choice.
// The original chooser is called unchanged. Load after open-infographic-builder-part-chooser.js.
function installBuilderBaseAiTile() {
  window.QNA = window.QNA || {};
  const original = window.QNA.openInfographicBuilderPartChooser;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: builder chooser missing'); return; }
  if (original.qnaAiWrapped) return;
  const wrapped = async function openInfographicBuilderPartChooserWithAi(partId) {
    const result = await original.apply(this, arguments);
    try {
      if (partId !== 'base') return result;
      const QNA = window.QNA;
      const grid = document.querySelector('#infographicBuilderChooser .infographic-builder-chooser__grid');
      if (!grid || grid.querySelector('.ai-bg-gen-tile')) return result;
      const access = await QNA.checkAiBackgroundAccess();
      if (!access || !access.allowed || !grid.isConnected) return result;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'infographic-builder-chooser__tile ai-bg-gen-tile';
      tile.appendChild(Object.assign(document.createElement('span'), { className: 'ai-bg-gen-tile__icon', textContent: '🪄' }));
      tile.appendChild(Object.assign(document.createElement('span'), { textContent: 'توليد صورة الخلفية' }));
      tile.addEventListener('click', () => {
        const chooser = document.getElementById('infographicBuilderChooser');
        if (chooser) chooser.remove();
        QNA.openAiBackgroundGenerator({ onApplied: (item) => QNA.chooseBuilderBaseGeneratedBackground(item) });
      });
      grid.insertBefore(tile, grid.firstChild);
    } catch (error) {
      console.warn('[QNA] ai-background builder tile failed', error);
    }
    return result;
  };
  wrapped.qnaAiWrapped = true;
  window.QNA.openInfographicBuilderPartChooser = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderBaseAiTile = installBuilderBaseAiTile;
  installBuilderBaseAiTile();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderBaseAiTile;

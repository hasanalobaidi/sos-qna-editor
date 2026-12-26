// v3.11.31 — Hasan (2026-10-19): «🗑️ إزالة صورة الخلفية». Back to «خلفية موحدة» (no picture). In the
// 3-part builder, a lower area showing «صورة الخلفية كاملة» goes back to «اختيار» so a real lower part
// can be chosen. Nothing is deleted from the server: the picture stays in the list / downloads.
async function removeInfographicBackgroundImage() {
  const QNA = window.QNA || {};
  if (typeof window.applyInfographicBackground !== 'function') { console.warn('[QNA] remove background: apply missing'); return; }
  window.applyInfographicBackground('clean');
  const values = window.infographicValues || {};
  if (window.state && window.state.template === 'infographic-builder' && values.builderBase === 'base-background'
    && typeof QNA.activateInfographicBuilder === 'function') {
    const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
    if (state) state.choices.base = null;
    await QNA.activateInfographicBuilder({ base: '' });
    const card = document.getElementById('infographicBuilderCard');
    if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') QNA.renderInfographicBuilderCard(card.parentElement);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.removeInfographicBackgroundImage = removeInfographicBackgroundImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = removeInfographicBackgroundImage;

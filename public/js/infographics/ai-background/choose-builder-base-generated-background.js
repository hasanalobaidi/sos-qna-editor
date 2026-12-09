// v3.10.70 — Records an AI plate as the choice for the builder's «الجزء السفلي» (area id 'base'),
// redraws the builder card and fires the same `qna:infographic-builder-change` event as the chooser.
function chooseBuilderBaseGeneratedBackground(item) {
  const QNA = window.QNA || {};
  if (!item || typeof QNA.getInfographicBuilderState !== 'function') return;
  const state = QNA.getInfographicBuilderState();
  state.choices.base = { id: `ai-background:${item.id}`, nameAr: item.nameAr, backgroundId: item.id };
  const card = document.getElementById('infographicBuilderCard');
  if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
    QNA.renderInfographicBuilderCard(card.parentElement);
  }
  document.dispatchEvent(new CustomEvent('qna:infographic-builder-change', {
    detail: { part: 'base', layout: state.choices.base.id, choices: Object.assign({}, state.choices) }
  }));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.chooseBuilderBaseGeneratedBackground = chooseBuilderBaseGeneratedBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = chooseBuilderBaseGeneratedBackground;

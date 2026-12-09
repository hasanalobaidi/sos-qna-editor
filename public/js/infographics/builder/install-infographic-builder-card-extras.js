// v3.10.97 — Wiring only: every time the builder card is drawn, the group switch is added to it.
// Wraps window.QNA.renderInfographicBuilderCard (original unchanged).
function installInfographicBuilderCardExtras() {
  window.QNA = window.QNA || {};
  const original = window.QNA.renderInfographicBuilderCard;
  if (typeof original !== 'function') { console.warn('[QNA] builder: card renderer missing'); return; }
  if (original.qnaExtras) return;
  const wrapped = function renderInfographicBuilderCardWithExtras(container) {
    const card = original.apply(this, arguments);
    try { if (card) window.QNA.renderInfographicBuilderGroupSwitch(card); }
    catch (error) { console.warn('[QNA] builder group switch failed', error); }
    return card;
  };
  wrapped.qnaExtras = true;
  window.QNA.renderInfographicBuilderCard = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderCardExtras = installInfographicBuilderCardExtras;
  installInfographicBuilderCardExtras();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderCardExtras;

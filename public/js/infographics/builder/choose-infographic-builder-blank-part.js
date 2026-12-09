// v3.11.18 — «⬜ فارغ» picked in a part chooser: closes the window, empties that area (nothing drawn
// there, its texts leave the left panel; text already typed stays in the values and comes back if the
// same part is chosen again) and refreshes the card. The export check then stops the export until a
// part is chosen for it (find-infographic-builder-blank-areas.js).
async function chooseInfographicBuilderBlankPart(area) {
  const QNA = window.QNA || {};
  if (!/^(head|body|base)$/.test(String(area))) return;
  const chooser = document.getElementById('infographicBuilderChooser');
  if (chooser) chooser.remove();
  const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
  if (state) state.choices[area] = null;
  const card = document.getElementById('infographicBuilderCard');
  if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') {
    QNA.renderInfographicBuilderCard(card.parentElement);
  }
  try { await QNA.activateInfographicBuilder({ [area]: '' }); }
  catch (error) { console.warn('[QNA] builder blank part failed', error); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.chooseInfographicBuilderBlankPart = chooseInfographicBuilderBlankPart;
}
if (typeof module !== 'undefined' && module.exports) module.exports = chooseInfographicBuilderBlankPart;

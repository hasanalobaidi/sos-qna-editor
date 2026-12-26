// v3.11.31 — Hasan (2026-10-19): a lower part (titles, photo…) must never sit on a background picture.
// The last choice wins:
//   reason 'part'       — a real lower part was chosen while a picture is applied → background goes back
//                         to «خلفية موحدة» (no picture; the colour swatches then show);
//   reason 'background' — a picture was applied (dropdown / generator) while a real lower part is shown
//                         → the lower area becomes «صورة الخلفية كاملة» (the picture IS the lower part).
// Builder only. «اختيار» ('') and «صورة الخلفية كاملة» are not real lower parts.
async function keepBuilderLowerPartOffImage(reason) {
  const QNA = window.QNA || {};
  if (!window.state || window.state.template !== 'infographic-builder') return false;
  const values = window.infographicValues || {};
  const base = String(values.builderBase || '');
  const realPart = !!base && base !== 'base-background';
  if (!realPart || !QNA.hasInfographicLowerImageBackground(values.backgroundId)) return false;
  if (reason === 'part') {
    window.applyInfographicBackground('clean');
    return true;
  }
  if (reason === 'background' && typeof QNA.activateInfographicBuilder === 'function') {
    const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
    if (state) state.choices.base = { id: 'base-background', nameAr: 'صورة الخلفية كاملة' };
    await QNA.activateInfographicBuilder({ base: 'base-background' });
    const card = document.getElementById('infographicBuilderCard');
    if (card && card.parentElement && typeof QNA.renderInfographicBuilderCard === 'function') QNA.renderInfographicBuilderCard(card.parentElement);
    return true;
  }
  return false;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.keepBuilderLowerPartOffImage = keepBuilderLowerPartOffImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = keepBuilderLowerPartOffImage;

// v3.11.31 — true when the infographic background carries a picture (landmark, generated, uploaded);
// false for «خلفية موحدة» and the colour plates ('color-…'), i.e. «بدون صورة سفلية».
function hasInfographicLowerImageBackground(backgroundId) {
  const id = String(backgroundId === undefined ? ((window.infographicValues || {}).backgroundId || 'clean') : backgroundId || 'clean');
  return !(id === 'clean' || id.startsWith('color-'));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.hasInfographicLowerImageBackground = hasInfographicLowerImageBackground;
}
if (typeof module !== 'undefined' && module.exports) module.exports = hasInfographicLowerImageBackground;

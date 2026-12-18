// v3.11.81 — wiring: the v3.11.31 rule (keep-builder-lower-part-off-image.js) is skipped when the background picture's
// lower third is free (has-free-lower-area-in-background.js) — a picture in the middle / top keeps its place AND the
// chosen lower part stays on it, in both directions (part chosen on the picture, picture applied under a part).
// A picture that fills the bottom keeps the old rule. Wraps QNA.keepBuilderLowerPartOffImage (original unchanged).
function installLowerPartOnFreeBackground() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.lowerPartOnFreeBackgroundInstalled) return;
  const keep = QNA.keepBuilderLowerPartOffImage;
  if (typeof keep !== 'function' || typeof QNA.hasFreeLowerAreaInBackground !== 'function') { console.warn('[QNA] lower part on free background: helpers missing'); return; }
  QNA.lowerPartOnFreeBackgroundInstalled = true;
  QNA.keepBuilderLowerPartOffImage = async function keepBuilderLowerPartOffImageUnlessFree() {
    const values = window.infographicValues || {};
    if (window.state && window.state.template === 'infographic-builder' && QNA.hasInfographicLowerImageBackground?.(values.backgroundId)) {
      try { if (await QNA.hasFreeLowerAreaInBackground(values.backgroundId)) return false; } catch (error) { console.warn('[QNA] free lower area check failed', error); }
    }
    return keep.apply(this, arguments);
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installLowerPartOnFreeBackground = installLowerPartOnFreeBackground;
  installLowerPartOnFreeBackground();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installLowerPartOnFreeBackground;

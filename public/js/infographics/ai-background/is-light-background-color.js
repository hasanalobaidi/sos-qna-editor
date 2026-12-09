// v3.10.70 — True when a #RRGGBB colour is light enough for black / dark text to stay clearly
// readable (WCAG relative luminance ≥ 0.7). Same rule as server/infographics/ai-background/is-light-hex-color.js.
function isLightBackgroundColor(hex) {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || ''));
  if (!match) return false;
  const lin = (v) => { const c = parseInt(v, 16) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * lin(match[1]) + 0.7152 * lin(match[2]) + 0.0722 * lin(match[3]) >= 0.7;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isLightBackgroundColor = isLightBackgroundColor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isLightBackgroundColor;

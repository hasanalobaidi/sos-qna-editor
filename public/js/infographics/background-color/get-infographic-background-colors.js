// v3.11.31 — Hasan (2026-10-19): when the infographic has NO lower image, the background colour can be
// chosen. Same light colours as the generator's clean area (get-ai-background-backdrop-colors.js), so
// dark text stays readable: «الملمس الأصلي» = the usual «خلفية موحدة» (id 'clean'), the others are a
// plain colour plate (id 'color-<name>', type 'clean' → no lower image) drawn from a tiny SVG data URL.
function getInfographicBackgroundColors() {
  const QNA = (typeof window !== 'undefined' && window.QNA) || {};
  const source = typeof QNA.getAiBackgroundBackdropColors === 'function' ? QNA.getAiBackgroundBackdropColors() : [];
  return source.map((color) => {
    if (!color.hex) {
      return { id: 'clean', nameAr: 'الملمس الأصلي', swatch: color.swatch, isTexture: true };
    }
    // The comment «infographics BG» puts 'infographics%20BG' in the URL: every «عام» template's setBackground()
    // (and the export path) then treats the plate as «بدون صورة سفلية» without any template change.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350"><!--infographics BG plain colour--><rect width="1080" height="1350" fill="${color.hex}"/></svg>`;
    return {
      id: `color-${color.id}`,
      nameAr: `خلفية ${color.nameAr}`,
      nameEn: `Plain ${color.nameEn} background`,
      filename: `color-${color.id}.svg`,
      url: `data:image/svg+xml,${encodeURIComponent(svg)}`,
      type: 'clean',
      hex: color.hex,
      swatch: color.swatch
    };
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBackgroundColors = getInfographicBackgroundColors;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBackgroundColors;

// v3.11.66 — Hasan (2026-10-20): the header logos must fit the infographic width with its protection margins (1000 of
// 1080 px, 40 px each side) at their real size. Waits for the preview's logo fit (fit-builder-logos.js, started by the
// last push of the values) and answers its scale: 1 = fits, < 1 = too wide (the template would have to shrink them).
async function checkBuilderLogoWidth() {
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw) { console.warn('[QNA] logo width: preview missing'); return 1; }
  try {
    const scale = await fw.__builderLogos;
    return typeof scale === 'number' && scale > 0 ? scale : 1;
  } catch (error) {
    console.warn('[QNA] logo width check failed', error);
    return 1;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkBuilderLogoWidth = checkBuilderLogoWidth;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkBuilderLogoWidth;

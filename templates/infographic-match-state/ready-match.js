import { loadTemplateFonts } from './load-template-fonts.js';

// Export readiness: fonts LOADED (not merely awaited), background decoded, then every image decoded.
export async function readyMatch() {
  await loadTemplateFonts();

  // Await canvas background image decode so the card never exports blank
  const canvas = document.getElementById('matchCanvas');
  if (canvas && canvas.style.backgroundImage) {
    const match = canvas.style.backgroundImage.match(/url\(['"]?(.*?)['"]?\)/);
    if (match && match[1]) {
      const bgImg = new Image();
      bgImg.src = match[1];
      if (!bgImg.complete) {
        try {
          await bgImg.decode();
        } catch (_) {
          await new Promise(r => { bgImg.onload = r; bgImg.onerror = r; });
        }
      }
    }
  }

  await Promise.all(Array.from(document.images).map(img => (img.complete && img.naturalWidth)
    ? Promise.resolve()
    : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })));
  return true;
}

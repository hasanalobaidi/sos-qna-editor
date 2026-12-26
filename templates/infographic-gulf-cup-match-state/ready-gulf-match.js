import { loadGulfTemplateFonts } from './load-gulf-template-fonts.js';

// Export readiness: fonts LOADED (not merely awaited), the plate decoded, then every image
// decoded. The plate is a CSS background, not an <img>, so document.images never covers it -
// that is exactly the "exported without its background" bug fixed platform-wide in v3.09.48.
export async function readyGulfMatch() {
  await loadGulfTemplateFonts();

  const canvas = document.getElementById('gulfMatchCanvas');
  const background = canvas && canvas.style.backgroundImage;
  const url = background && background.match(/url\(['"]?(.*?)['"]?\)/);
  if (url && url[1]) {
    const plate = new Image();
    plate.src = url[1];
    if (!(plate.complete && plate.naturalWidth)) {
      try { await plate.decode(); }
      catch (_) { await new Promise(r => { plate.onload = r; plate.onerror = r; }); }
    }
  }

  await Promise.all(Array.from(document.images).map(img => (img.complete && img.naturalWidth)
    ? Promise.resolve()
    : new Promise(r => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); })));
  return true;
}

import { loadTemplateFonts } from './load-template-fonts.js';

// Export readiness: the background, every club crest and both DIN weights must have decoded before
// a capture, or the export lands with missing logos or fallback-font text. Fonts are LOADED, not
// merely awaited - see load-template-fonts.js for why ready() alone is not enough.
export async function readyStandings() {
  await loadTemplateFonts();

  // Await CSS background image decode so the canvas is never captured blank
  const bgImg = new Image();
  bgImg.src = '/sos-qna-editor/templates/infographic-sport-standings/assets/background.png';
  if (!bgImg.complete) {
    try {
      await bgImg.decode();
    } catch (_) {
      await new Promise(r => { bgImg.onload = r; bgImg.onerror = r; });
    }
  }

  const images = Array.from(document.images);
  await Promise.all(images.map(img => (img.complete && img.naturalWidth)
    ? Promise.resolve()
    : new Promise(resolve => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      })));
  return true;
}

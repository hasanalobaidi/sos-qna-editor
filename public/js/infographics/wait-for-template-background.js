// v3.09.48 — waits for a template's CSS background image to finish decoding.
//
// Why this exists: v3.09.47 taught the SHARED ready-fixed-infographic.js to wait for
// the canvas background, but the templates that carry their own ready.js — the two
// statement templates, نموذج ١, and the economy/local pairs — still waited only on
// document.images. A background set through style.backgroundImage is not an <img>, so
// document.images never covers it and the export could fire before the plate painted.
// That is the "exported infographic came out without its background" class of bug.
// One function per file (QNA rule).
export default async function waitForTemplateBackground(selectors = ['#canvas', '.canvas', '#bgLayer', '.bg-layer', '#infographicCanvas']) {
  const seen = new Set();
  for (const selector of selectors) {
    for (const node of document.querySelectorAll(selector)) {
      const backgroundImage = window.getComputedStyle(node).backgroundImage;
      if (!backgroundImage || backgroundImage === 'none') continue;
      for (const match of backgroundImage.matchAll(/url\((['"]?)(.*?)\1\)/g)) {
        const url = match[2];
        if (!url || url.startsWith('data:') || seen.has(url)) continue;
        seen.add(url);
        const image = new Image();
        image.src = url;
        if (image.complete && image.naturalWidth > 0) continue;
        try {
          await image.decode();
        } catch (_) {
          await new Promise(resolve => { image.onload = resolve; image.onerror = resolve; });
        }
      }
    }
  }
  return true;
}

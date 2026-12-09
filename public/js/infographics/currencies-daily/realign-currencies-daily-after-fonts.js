// v3.12.30 — «أسعار أهم العملات»: put every number back on its baseline once the REAL font is loaded — the fix
// «الطقس» got in v3.12.22, for this template. The page can fill its boxes before DIN Bold has arrived, so the first
// baseline placement (shared baseline/install-baseline-watch.js) may measure the fallback font, and
// document.fonts.ready may already have resolved, so nothing would place them again (seen once here: +3 px).
// Here: wait for DIN Bold (the date and the 18 prices), re-place every `[data-baseline]` box, and again whenever the
// browser finishes loading another font ('loadingdone'). The automatic export waits for this (window.__weatherFontsAligned,
// read by weather-auto/render-weather-auto-png.js). Resolves when done. One function per file (Rule A1).

import alignCurrenciesDailyBaselines from './align-currencies-daily-baselines.js';

export default async function realignCurrenciesDailyAfterFonts(root = document) {
  const alignAll = alignCurrenciesDailyBaselines.bind(null, root); // the placement itself is its own file (Rule A1)
  if (!document.fonts || typeof document.fonts.load !== 'function') {
    console.warn('[QNA] «أسعار أهم العملات»: document.fonts missing — baseline placed with the current font');
    alignAll();
    return false;
  }
  document.fonts.addEventListener('loadingdone', alignAll);
  try {
    await Promise.all([document.fonts.load('700 28.65px din', '0123456789.'), document.fonts.load('700 31.3px din', 'الإثنين 2026')]);
  } catch (err) {
    console.warn('[QNA] «أسعار أهم العملات»: font load failed', err);
  }
  alignAll();
  return true;
}

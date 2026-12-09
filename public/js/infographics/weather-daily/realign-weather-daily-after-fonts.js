// v3.12.22 — «الطقس»: put every number back on its baseline once the REAL fonts are loaded.
// The bug (Hasan 27 Oct 2026, the first automatic export: «numbers looks shifted down»): the template fills its
// boxes before DIN Medium has arrived, so the first baseline placement measured the fallback font; document.fonts.ready
// had already resolved (no web font was in use yet), so nothing re-placed them. Each computer's fallback font is
// different, so the numbers landed at a different height on the Mac (+12 px) and on Linux (+5 px).
// Here: wait for the two fonts the template uses (DIN Medium numbers, DIN Regular date), then re-place every
// `[data-baseline]` box, and do it again whenever the browser finishes loading another font ('loadingdone').
// Resolves when done. One function per file (Rule A1).

import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default async function realignWeatherDailyAfterFonts(root = document) {
  const alignAll = () => root.querySelectorAll('[data-baseline]').forEach(el => alignTextToBaseline(el, parseFloat(el.dataset.baseline)));
  if (!document.fonts || typeof document.fonts.load !== 'function') {
    console.warn('[QNA] «الطقس»: document.fonts missing — baseline placed with the current font');
    alignAll();
    return false;
  }
  document.fonts.addEventListener('loadingdone', alignAll);
  try {
    await Promise.all([document.fonts.load('52.72px dinmd', '0123456789'), document.fonts.load('35px din', 'صباح 2026')]);
  } catch (err) {
    console.warn('[QNA] «الطقس»: font load failed', err);
  }
  alignAll();
  return true;
}

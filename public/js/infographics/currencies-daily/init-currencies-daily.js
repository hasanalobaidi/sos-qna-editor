// v3.12.16 — «أسعار أهم العملات مقابل الريال القطري» (الثوابت / Nov 2026, Arabic Instagram): page start-up.
// The date and the eighteen prices are ordinary fields (same keys as «أسعار العملات»), drawn and fitted by
// set-fixed-infographic-values.js. This only keeps every `[data-baseline]` box on the artwork's baseline
// (v3.12.14 method), so the numbers sit at the same height on Mac, Windows and the export server.
// init-fixed-infographic.js (loaded before this module) fills the boxes from the URL on export and from
// setAll() in the editor; the baseline watch follows every change. One function per file (Rule A1).

import installBaselineWatch from '../baseline/install-baseline-watch.js';
import realignCurrenciesDailyAfterFonts from './realign-currencies-daily-after-fonts.js'; // v3.12.30

export default function initCurrenciesDaily() {
  if (!document.querySelector('[data-baseline]')) {
    console.warn('[QNA] «أسعار أهم العملات»: no [data-baseline] boxes found');
    return false;
  }
  installBaselineWatch(document);
  // v3.12.30 — again after the real DIN Bold loads; the automatic export (render-weather-auto-png.js) waits for it.
  window.__weatherFontsAligned = realignCurrenciesDailyAfterFonts(document);
  return true;
}

initCurrenciesDaily();

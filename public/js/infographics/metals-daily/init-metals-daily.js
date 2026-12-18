// v3.12.11 — «أسعار المعادن اليوم» (الثوابت / Nov 2026, Arabic Instagram): page start-up.
// The date is an ordinary field (set-fixed-infographic-values.js). The three changes and the six prices
// are managed here (render-metals-daily-values.js): changes in the artwork's «0.56-» form, prices at one
// common size. Values come from the URL first (the export path, which never calls setAll()), then from
// every setAll() the editor preview sends. init-fixed-infographic.js (loaded before this module) defines
// window.QNA synchronously, so no polling is needed. One function per file (Rule A1).

import renderMetalsDailyValues from './render-metals-daily-values.js?v=20261026_1';
import readMetalsDailyUrlValues from './read-metals-daily-url-values.js?v=20261026_1';
import makeMetalsDailySetAll from './make-metals-daily-set-all.js?v=20261026_1';
import installBaselineWatch from '../baseline/install-baseline-watch.js'; // v3.12.27: same position on Mac / PC / server

export default function initMetalsDaily() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] «أسعار المعادن اليوم»: QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readMetalsDailyUrlValues();
  window.QNA.setAll = makeMetalsDailySetAll(window.QNA.setAll, state);
  renderMetalsDailyValues(state);
  installBaselineWatch(document);
  // Fit again once DIN has loaded; queued before QNA.ready() waits on the same fonts, so the export never
  // captures a size measured with the fallback font.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
  return true;
}

initMetalsDaily();

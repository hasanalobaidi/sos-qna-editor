// v3.12.96 — «أسعار المعادن اليوم» English Instagram (infographic-metals-daily-en): page start-up — the English twin of
// init-metals-daily.js (values from the URL, setAll wrapper, baseline watch, refit after DIN loads). The only
// difference is the change format («- 0.56», render-metals-daily-en-values.js). Sets window.__weatherFontsAligned so
// the automatic render (weather-auto/render-weather-auto-png.js) waits for the real fonts. One function per file (Rule A1).

import renderMetalsDailyEnValues from './render-metals-daily-en-values.js?v=20261031_1';
import readMetalsDailyUrlValues from './read-metals-daily-url-values.js?v=20261026_1';
import makeMetalsDailyEnSetAll from './make-metals-daily-en-set-all.js?v=20261031_1';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initMetalsDailyEn() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] Metal Prices (EN): QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readMetalsDailyUrlValues();
  window.QNA.setAll = makeMetalsDailyEnSetAll(window.QNA.setAll, state);
  renderMetalsDailyEnValues(state);
  installBaselineWatch(document);
  if (document.fonts && document.fonts.ready) window.__weatherFontsAligned = document.fonts.ready.then(() => { window.QNA.setAll({}); return true; });
  return true;
}

initMetalsDailyEn();

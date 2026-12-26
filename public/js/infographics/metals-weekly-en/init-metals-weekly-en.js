// v3.14.151 — «Weekly Metal Prices» English Instagram (infographic-metals-weekly-en): page start-up — the English twin of
// metals-weekly-range/init-metals-weekly-range.js (values from the URL — the export path —, setAll wrapper, baseline
// watch, redraw after DIN loads). Sets window.__weatherFontsAligned so the automatic render
// (weather-auto/render-weather-auto-png.js) waits for the real fonts, as the English daily does. One function per file.

import renderMetalsWeeklyEnValues from './render-metals-weekly-en-values.js?v=20261210_1';
import readMetalsWeeklyRangeUrlValues from '../metals-weekly-range/read-metals-weekly-range-url-values.js?v=20261105_range_1';
import makeMetalsWeeklyEnSetAll from './make-metals-weekly-en-set-all.js?v=20261210_1';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initMetalsWeeklyEn() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] Weekly Metal Prices (EN): QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readMetalsWeeklyRangeUrlValues();
  window.QNA.setAll = makeMetalsWeeklyEnSetAll(window.QNA.setAll, state);
  renderMetalsWeeklyEnValues(state);
  installBaselineWatch(document);
  if (document.fonts && document.fonts.ready) window.__weatherFontsAligned = document.fonts.ready.then(() => { window.QNA.setAll({}); return true; });
  return true;
}

initMetalsWeeklyEn();

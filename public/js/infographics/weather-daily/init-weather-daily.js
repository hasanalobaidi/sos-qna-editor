// v3.12.18 — «الطقس الصباحي» / «الطقس المسائي» (الثوابت / Nov 2026, Arabic Instagram): page start-up.
// The date line and the fourteen temperatures are ordinary fields, drawn and fitted by
// set-fixed-infographic-values.js (the date gets its «صباح» / «ليوم» from the box's data-prefix). This only keeps
// every `[data-baseline]` box on the artwork's baseline (v3.12.14 method), so the numbers sit at the same height
// on Mac, Windows and the export server. init-fixed-infographic.js (loaded before this module) fills the boxes;
// the baseline watch follows every change. One function per file (Rule A1).

import installBaselineWatch from '../baseline/install-baseline-watch.js';
import realignWeatherDailyAfterFonts from './realign-weather-daily-after-fonts.js'; // v3.12.22

export default function initWeatherDaily() {
  if (!document.querySelector('[data-baseline]')) {
    console.warn('[QNA] «الطقس»: no [data-baseline] boxes found');
    return false;
  }
  installBaselineWatch(document);
  window.__weatherFontsAligned = realignWeatherDailyAfterFonts(document); // v3.12.22 — after the real fonts load
  return true;
}

initWeatherDaily();

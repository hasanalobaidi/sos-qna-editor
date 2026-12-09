// «أسعار المعادن في الأسبوع» (الثوابت / Nov 2026 / اسبوعي — infographic-metals-weekly and -story): page start-up.
// The week's date line («الخميس 29 أكتوبر 2026») is an ordinary field («week_date»); the six prices are managed here
// (one common size). Values come from the URL first (the export path), then from every setAll() of the editor preview.
// Every text is placed by its measured baseline on every system (baseline/install-baseline-watch.js).
// One function per file (Rule A1).

import renderMetalsWeeklyValues from './render-metals-weekly-values.js?v=20261104_1';
import readMetalsWeeklyUrlValues from './read-metals-weekly-url-values.js?v=20261104_1';
import makeMetalsWeeklySetAll from './make-metals-weekly-set-all.js?v=20261104_1';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initMetalsWeekly() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] «أسعار المعادن في الأسبوع»: QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readMetalsWeeklyUrlValues();
  window.QNA.setAll = makeMetalsWeeklySetAll(window.QNA.setAll, state);
  renderMetalsWeeklyValues(state);
  installBaselineWatch(document);
  // Fit again once DIN has loaded; queued before QNA.ready() waits on the same fonts (the daily template's rule).
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
  return true;
}

initMetalsWeekly();

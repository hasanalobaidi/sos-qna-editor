// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign, infographic-metals-weekly): page start-up. Values come from the URL
// first (the export path), then from every setAll() of the editor preview. Every text is placed by its measured baseline
// on every system (baseline/install-baseline-watch.js). One function per file (Rule A1).

import renderMetalsWeeklyRangeValues from './render-metals-weekly-range-values.js?v=20261126_pct_2';
import readMetalsWeeklyRangeUrlValues from './read-metals-weekly-range-url-values.js?v=20261105_range_1';
import makeMetalsWeeklyRangeSetAll from './make-metals-weekly-range-set-all.js?v=20261126_pct_2';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initMetalsWeeklyRange() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] «أسعار المعادن في الأسبوع»: QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readMetalsWeeklyRangeUrlValues();
  window.QNA.setAll = makeMetalsWeeklyRangeSetAll(window.QNA.setAll, state);
  renderMetalsWeeklyRangeValues(state);
  installBaselineWatch(document);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
  return true;
}

initMetalsWeeklyRange();

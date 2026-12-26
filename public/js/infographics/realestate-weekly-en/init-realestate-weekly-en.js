// v3.14.188 — «Weekly Real Estate Transactions» (infographic-realestate-weekly-en): page start-up — values from the URL (the
// export path, same 11 keys as the Arabic page: ../realestate-weekly/read-realestate-weekly-url-values.js), setAll wrapper,
// redraw after DIN loads. Sets window.__weatherFontsAligned so a server render waits for the real fonts.
// One function per file (Rule A1).

import renderRealestateWeeklyEnValues from './render-realestate-weekly-en-values.js?v=20261217_v314192';
import readRealestateWeeklyUrlValues from '../realestate-weekly/read-realestate-weekly-url-values.js?v=20261217_v314192';
import makeRealestateWeeklyEnSetAll from './make-realestate-weekly-en-set-all.js?v=20261217_v314192';

export default function initRealestateWeeklyEn() {
  if (!window.QNA || typeof window.QNA.setAll !== 'function') {
    console.warn('[QNA] Weekly Real Estate (EN): QNA.setAll missing — init-fixed-infographic.js must load first');
    return false;
  }
  const state = readRealestateWeeklyUrlValues();
  window.QNA.setAll = makeRealestateWeeklyEnSetAll(window.QNA.setAll, state);
  renderRealestateWeeklyEnValues(state);
  if (document.fonts && document.fonts.ready) window.__weatherFontsAligned = document.fonts.ready.then(() => { window.QNA.setAll({}); return true; });
  return true;
}

initRealestateWeeklyEn();

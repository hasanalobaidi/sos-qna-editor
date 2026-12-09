// v3.14.87 — «أسعار الوقود» (الثوابت / Nov 2026 / شهري, Arabic + English Instagram): page start-up.
// Fields are ordinary data-field layers filled by init-fixed-infographic.js (loaded first). This only keeps every
// text on its design baseline (installBaselineWatch, v3.12.27 rule) and refits once DIN has loaded, so the export
// never captures a size measured with the fallback font. One function per file (Rule A1).

import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initFuelMonthly() {
  installBaselineWatch(document);
  if (window.QNA && typeof window.QNA.setAll === 'function' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => window.QNA.setAll({}));
  }
  return true;
}

initFuelMonthly();

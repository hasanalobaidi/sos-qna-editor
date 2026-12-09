// v3.13.16 — «اغلاق البورصة» English Instagram (infographic-qse-closing-en): page start-up — the Arabic Instagram's
// start-up (init-qse-closing.js) with the English change row. Rows: same sorting and «+X» / «-X» text as the Arabic copy.
// Original notes of the Arabic start-up:
// Same data as «ختام البورصة» (same 30 field keys, same QNA / QSE / Al Majmoua auto-fill), new design.
// The companies use the SAME arrangement as «ختام البورصة» (Hasan, 26 Oct 2026): the same sorting
// (biggest change on top) and the same «+X» / «-X» text, reused from its own modules.
// Every value reaches this page as a hidden [data-field] span (from setAll() in the editor, and from the
// URL in an export, which never calls setAll() — the v3.10.61 lesson); this reads the spans and paints.
// One function per file (Rule A1).

import getStockClosingGainerRows from '../get-stock-closing-gainer-rows.js';
import getStockClosingLoserRows from '../get-stock-closing-loser-rows.js';
import applyStockClosingRows from '../apply-stock-closing-rows.js';
import applyQseClosingEnChange from './apply-qse-closing-en-change.js';
import installBaselineWatch from '../baseline/install-baseline-watch.js'; // v3.12.27: same position on Mac / PC / server

export default function initQseClosingEn() {
  const text = key => {
    const node = document.querySelector('#qseClosingData [data-field="' + key + '"]');
    return node ? (node.textContent || '') : '';
  };
  const run = () => {
    const gainers = [];
    const losers = [];
    for (let i = 0; i < 5; i++) {
      gainers.push({ name: text('gainer_name_' + i), pct: text('gainer_pct_' + i) });
      losers.push({ name: text('loser_name_' + i), pct: text('loser_pct_' + i) });
    }
    applyStockClosingRows(getStockClosingGainerRows(gainers), getStockClosingLoserRows(losers));
    applyQseClosingEnChange(text('change_points'), text('change_percent'));
  };

  const data = document.getElementById('qseClosingData');
  if (data) new MutationObserver(run).observe(data, { subtree: true, characterData: true, childList: true });
  else console.warn('[QNA] «اغلاق البورصة» English: #qseClosingData missing');

  const hook = () => {
    if (!window.QNA || !window.QNA.setAll) return false;
    const original = window.QNA.setAll;
    window.QNA.setAll = function (values = {}) {
      original(values);
      run();
    };
    return true;
  };
  if (!hook()) {
    const timer = setInterval(() => { if (hook()) clearInterval(timer); }, 50);
    setTimeout(() => clearInterval(timer), 15000);
  }
  // The shared fit loop first runs with the fallback font (DIN not loaded yet), so «9,848.95» and the
  // trading numbers were shrunk ~10px and never grew back (seen in the Mac browser, 26 Oct 2026). Fill
  // EVERYTHING again once the fonts are in; queued before QNA.ready() waits on the same fonts, so the
  // export never sees the first fit (the v3.12.08 «افتتاح البورصة» fix).
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (window.QNA && typeof window.QNA.setAll === 'function') window.QNA.setAll({});
      else run();
    });
  }
  run();
  installBaselineWatch(document);
}

initQseClosingEn();

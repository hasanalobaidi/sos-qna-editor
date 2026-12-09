// v3.12.08 — «افتتاح البورصة» (الثوابت / Nov 2026, Arabic Instagram): page start-up.
// Same data as «افتتاحية البورصة» (same field keys, same QNA-bulletin auto-fill), new design:
// sector lines sorted by value + green / red arrow. Values are read from the URL first, because the
// export renders this page from the URL and never calls setAll() (the v3.10.61 lesson).
// One function per file (Rule A1).

import applyQseIndexRows from './apply-qse-index-rows.js';
import applyQseIndexArrow from './apply-qse-index-arrow.js';
import normalizeArabicStockSectorValue from '../normalize-arabic-stock-sector-value.js';
import installBaselineWatch from '../baseline/install-baseline-watch.js'; // v3.12.14: same position on Mac / PC / server

export default function initQseIndex() {
  const state = { sectors: [], values: {} };
  const run = () => {
    applyQseIndexRows(state.sectors.map(normalizeArabicStockSectorValue));
    applyQseIndexArrow(state.values);
  };
  const start = () => {
    if (!window.QNA || !window.QNA.setAll) return false;
    const params = new URLSearchParams(location.search);
    let supplied = {};
    try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) { supplied = {}; }
    for (let i = 0; i < 7; i++) {
      const key = 'sector' + i;
      state.sectors[i] = String(supplied[key] ?? params.get(key) ?? '0.00 %');
    }
    state.values.direction = String(supplied.direction ?? params.get('direction') ?? 'ربح');
    state.values.arrow = String(supplied.arrow ?? params.get('arrow') ?? '');
    const original = window.QNA.setAll;
    window.QNA.setAll = function (values = {}) {
      original(values);
      for (let i = 0; i < 7; i++) {
        if (typeof values['sector' + i] === 'string') state.sectors[i] = values['sector' + i];
      }
      if (typeof values.direction === 'string') state.values.direction = values.direction;
      if (typeof values.arrow === 'string') state.values.arrow = values.arrow;
      run();
    };
    run();
    installBaselineWatch(document);
    // The shared fit loop first runs with the fallback font (DIN not loaded yet), so a long number such as
    // «120.45» stopped shrinking too early and was cut. Fit everything again once the fonts are in; this is
    // queued before QNA.ready() waits on the same fonts, so the export never sees the first fit.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
    return true;
  };
  if (!start()) {
    const timer = setInterval(() => { if (start()) clearInterval(timer); }, 60);
    setTimeout(() => clearInterval(timer), 15000);
  }
}

initQseIndex();

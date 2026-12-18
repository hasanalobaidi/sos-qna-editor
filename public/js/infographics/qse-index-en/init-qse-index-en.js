// v3.12.97 — «افتتاح البورصة» English Instagram (infographic-qse-index-en, 1080×1350): page start-up — the English
// twin of qse-index/init-qse-index.js (values read from the URL first, because the export renders this page from the
// URL and never calls setAll(); setAll wrapper; baseline watch; refit once DIN is loaded). Differences: the English
// sector lines + English value order («-0.43 %», format-qse-index-en-sector.js). The green / red arrow is the Arabic
// copy's own function (same ids, same «ربح / خسر» reading — the English copy gets the Arabic fields).
// One function per file (Rule A1).

import applyQseIndexEnRows from './apply-qse-index-en-rows.js?v=20261031_1';
import formatQseIndexEnSector from './format-qse-index-en-sector.js?v=20261031_1';
import applyQseIndexArrow from '../qse-index/apply-qse-index-arrow.js';
import installBaselineWatch from '../baseline/install-baseline-watch.js';

export default function initQseIndexEn() {
  const state = { sectors: [], values: {} };
  const run = () => {
    applyQseIndexEnRows(state.sectors.map(formatQseIndexEnSector));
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
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => window.QNA.setAll({}));
    return true;
  };
  if (!start()) {
    const timer = setInterval(() => { if (start()) clearInterval(timer); }, 60);
    setTimeout(() => clearInterval(timer), 15000);
  }
}

initQseIndexEn();

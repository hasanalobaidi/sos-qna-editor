// v3.10.55 — «افتتاحية البورصة (إنجليزي) — إنستغرام» (1080x1350): sorted sector rows, Gaining / Losing
// wording and the chevron, kept in step with every setAll(). One function per file (Rule A1).

import applyStockOpeningInstaEnRows from './apply-stock-opening-insta-en-rows.js?v=20261004_open_insta_en_1';
import applyStockOpeningInstaEnDirection from './apply-stock-opening-insta-en-direction.js?v=20261004_open_insta_en_1';

export default function initStockOpeningInstaEn() {
  const state = { sectors: [], values: {} };
  const run = () => { applyStockOpeningInstaEnRows(state.sectors); applyStockOpeningInstaEnDirection(state.values); };
  const start = () => {
    if (!window.QNA || !window.QNA.setAll) return false;
    const params = new URLSearchParams(location.search);
    let supplied = {};
    try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) {}
    for (let i = 0; i < 7; i++) {
      const node = document.querySelector('[data-field="sector' + i + '"]');
      state.sectors[i] = String(supplied['sector' + i] ?? params.get('sector' + i) ?? (node ? node.textContent : '') ?? '');
    }
    state.values.direction = supplied.direction ?? params.get('direction') ?? '';
    state.values.arrow = supplied.arrow ?? params.get('arrow') ?? '';
    const original = window.QNA.setAll;
    window.QNA.setAll = function (values = {}) {
      original(values);
      for (let i = 0; i < 7; i++) {
        if (typeof values['sector' + i] === 'string') state.sectors[i] = values['sector' + i];
      }
      Object.assign(state.values, values);
      run();
    };
    run();
    return true;
  };
  if (!start()) {
    const timer = setInterval(() => { if (start()) clearInterval(timer); }, 60);
    setTimeout(() => clearInterval(timer), 15000);
  }
}

initStockOpeningInstaEn();

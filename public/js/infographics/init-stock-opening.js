// v3.09.92 — «افتتاحية البورصة»: sort sector labels and values as one unit.
// The generic field binder leaves these managed percentage slots alone.

import applyStockSectorRows from './apply-stock-sector-rows.js';
import normalizeArabicStockSectorValue from './normalize-arabic-stock-sector-value.js';
import applyStockArrowDirection from './apply-stock-arrow-direction.js';

export default function initStockOpening() {
  const state = { sectors: [], values: {} };
  const readSlots = () => Array.from({ length: 7 }, (_, i) => {
    const node = document.querySelector('[data-field="sector' + i + '"]');
    return node ? node.textContent : '';
  });
  const run = () => { applyStockSectorRows(state.sectors.map(normalizeArabicStockSectorValue)) /* v3.11.08 Arabic order */; applyStockArrowDirection(state.values); };
  const start = () => {
    if (!window.QNA || !window.QNA.setAll) return false;
    const slots = readSlots();
    const params = new URLSearchParams(location.search);
    let supplied = {};
    try { supplied = JSON.parse(params.get('infographicFields') || '{}'); } catch (_) {}
    for (let i = 0; i < 7; i++) {
      const key = 'sector' + i;
      state.sectors[i] = String(supplied[key] ?? params.get(key) ?? slots[i] ?? '0.00 %');
    }
    // v3.10.61 (bug fix) — the export renders this page from the URL values and never calls setAll(), and this
    // runs before the field binder fills the DOM: the direction read here was empty, so a «خسر» post exported
    // with the arrow UP (the preview was right because the editor calls setAll). Read the supplied values first.
    const move = document.querySelector('[data-field="direction"]');
    state.values.direction = String(supplied.direction ?? params.get('direction') ?? (move ? move.textContent : '') ?? '');
    state.values.arrow = String(supplied.arrow ?? params.get('arrow') ?? '');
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

initStockOpening();

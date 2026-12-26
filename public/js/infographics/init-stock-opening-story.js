// v3.10.05 — «افتتاحية البورصة - ستوري»: controller for Story size (1080x1920).
// Reuses identical sector sorting, positive/negative coloring, and market change data.
// One function per file (QNA rule).

import applyStockSectorRows from './apply-stock-sector-rows.js';
import normalizeArabicStockSectorValue from './normalize-arabic-stock-sector-value.js';

export default function initStockOpeningStory() {
  const state = { sectors: [], values: {} };
  const readSlots = () => Array.from({ length: 7 }, (_, i) => {
    const node = document.querySelector('[data-field="sector' + i + '"]');
    return node ? node.textContent : '';
  });
  const updateHeadline = () => {
    const hl = document.querySelector('.so-headline');
    if (!hl) return;
    const dir = (state.values.direction || '').trim() || 'ربح';
    const chg = (state.values.change || '').trim() || '00.00';
    if (dir.includes('نقطة')) {
      hl.textContent = dir;
    } else {
      hl.textContent = `${dir} ${chg} نقطة في بداية التعاملات`;
    }
  };
  const run = () => {
    applyStockSectorRows(state.sectors.map(normalizeArabicStockSectorValue)) /* v3.11.08 Arabic order */;
    updateHeadline();
  };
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
    state.values.direction = supplied.direction ?? params.get('direction') ?? 'ربح';
    state.values.change = supplied.change ?? params.get('change') ?? '00.00';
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

initStockOpeningStory();

// v3.10.39 — «افتتاحية البورصة (إنجليزي) - ستوري»: Controller for Story size (1080x1920).
// Manages English sector sorting, positive/negative coloring, and market headline.
// One function per file (Rule A1).

import applyStockSectorRowsEn from './apply-stock-sector-rows-en.js';

export default function initStockOpeningStoryEn() {
  const state = { sectors: [], values: {} };
  const readSlots = () => Array.from({ length: 7 }, (_, i) => {
    const node = document.querySelector('[data-field="sector' + i + '"]');
    return node ? node.textContent : '';
  });

  const updateHeadline = () => {
    const hl = document.querySelector('.so-headline');
    if (!hl) return;
    const dir = (state.values.direction || '').trim() || 'Gains';
    const chg = (state.values.change || '').trim() || '00.00';
    if (dir.toLowerCase().includes('point') || dir.length > 25) {
      hl.textContent = dir;
    } else {
      const dirLower = dir.toLowerCase();
      const isLoss = dirLower.includes('lose') || dirLower.includes('loss') || dirLower.includes('خسر') || dirLower.includes('-') || chg.includes('-');
      const cleanChange = chg.replace(/[-+]/g, '').trim() || '00.00';
      hl.textContent = isLoss
        ? `Loses ${cleanChange} points in the beginning of trading`
        : `Gains ${cleanChange} points in the beginning of trading`;
    }
  };

  const run = () => {
    applyStockSectorRowsEn(state.sectors);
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
    state.values.direction = supplied.direction ?? params.get('direction') ?? 'Gains';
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

initStockOpeningStoryEn();

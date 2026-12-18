// v3.10.39 — «ختام البورصة (إنجليزي)»: Initialize sorting, LTR formatting, and rendering for English edition.
// One function per file (Rule A1).

import getStockClosingGainerRows from './get-stock-closing-gainer-rows.js';
import getStockClosingLoserRows from './get-stock-closing-loser-rows.js';
import applyStockClosingRows from './apply-stock-closing-rows.js';
import formatStockClosingChangeEn from './format-stock-closing-change-en.js';

export default function initStockClosingEn() {
  const state = {
    gainers: Array.from({ length: 5 }, () => ({ name: '', pct: '' })),
    losers: Array.from({ length: 5 }, () => ({ name: '', pct: '' }))
  };

  const readStateFromDom = () => {
    for (let i = 0; i < 5; i++) {
      const gNameEl = document.querySelector('[data-field="gainer_name_' + i + '"]');
      const gPctEl = document.querySelector('[data-field="gainer_pct_' + i + '"]');
      if (gNameEl) state.gainers[i].name = gNameEl.textContent || '';
      if (gPctEl) state.gainers[i].pct = gPctEl.textContent || '';

      const lNameEl = document.querySelector('[data-field="loser_name_' + i + '"]');
      const lPctEl = document.querySelector('[data-field="loser_pct_' + i + '"]');
      if (lNameEl) state.losers[i].name = lNameEl.textContent || '';
      if (lPctEl) state.losers[i].pct = lPctEl.textContent || '';
    }
  };

  const formatMetrics = () => {
    const ptsEl = document.querySelector('[data-field="change_points"]');
    const pctEl = document.querySelector('[data-field="change_percent"]');
    if (ptsEl && ptsEl.textContent) {
      ptsEl.textContent = formatStockClosingChangeEn(ptsEl.textContent, false);
    }
    if (pctEl && pctEl.textContent) {
      pctEl.textContent = formatStockClosingChangeEn(pctEl.textContent, true);
    }
  };

  const run = () => {
    const sortedGainers = getStockClosingGainerRows(state.gainers);
    const sortedLosers = getStockClosingLoserRows(state.losers);
    applyStockClosingRows(sortedGainers, sortedLosers);
    formatMetrics();
  };

  const hookSetAll = () => {
    if (!window.QNA || !window.QNA.setAll) return false;
    const original = window.QNA.setAll;
    window.QNA.setAll = function (values = {}) {
      original(values);
      for (let i = 0; i < 5; i++) {
        if (typeof values['gainer_name_' + i] === 'string') state.gainers[i].name = values['gainer_name_' + i];
        if (typeof values['gainer_pct_' + i] === 'string') state.gainers[i].pct = values['gainer_pct_' + i];
        if (typeof values['loser_name_' + i] === 'string') state.losers[i].name = values['loser_name_' + i];
        if (typeof values['loser_pct_' + i] === 'string') state.losers[i].pct = values['loser_pct_' + i];
      }
      run();
    };
    return true;
  };

  const dataContainer = document.getElementById('stockClosingData');
  if (dataContainer) {
    const observer = new MutationObserver(() => {
      readStateFromDom();
      run();
    });
    observer.observe(dataContainer, { subtree: true, characterData: true, childList: true });
  }

  if (!hookSetAll()) {
    const timer = setInterval(() => {
      if (hookSetAll()) clearInterval(timer);
    }, 50);
    setTimeout(() => clearInterval(timer), 15000);
  }

  readStateFromDom();
  run();
}

initStockClosingEn();

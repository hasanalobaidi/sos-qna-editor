// v3.14.151 — «Weekly Metal Prices» English Instagram: draw the three changes the English daily way («- 0.19»,
// normalize-metals-daily-change-en.js; each fitted on its own with a margin, fit-metals-weekly-pct-node.js) and the six
// prices at ONE common size (fit-metals-daily-node.js, the daily rule). A value drawn smaller than its artwork size is
// lifted so its digits stay centred in the bar / maroon box (get-metals-weekly-pct-baseline.js); data-baseline-artwork
// keeps the artwork baseline, data-baseline the one in use (the baseline watch re-reads it). Empty → nothing written.
// One function per file (Rule A1).

import normalizeMetalsDailyChangeEn from '../metals-daily/normalize-metals-daily-change-en.js?v=20261031_1';
import fitMetalsDailyNode from '../metals-daily/fit-metals-daily-node.js?v=20261026_1';
import fitMetalsWeeklyPctNode from '../metals-weekly-range/fit-metals-weekly-pct-node.js?v=20261126_pct_1';
import getMetalsWeeklyPctBaseline from '../metals-weekly-range/get-metals-weekly-pct-baseline.js?v=20261126_pct_2';
import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function renderMetalsWeeklyEnValues(values) {
  const prices = [...document.querySelectorAll('.mwe-price[data-field]')];
  const pcts = [...document.querySelectorAll('.mwe-pct[data-field]')];
  if (prices.length !== 6 || pcts.length !== 3) {
    console.warn('[QNA] Weekly Metal Prices (EN): expected 6 price + 3 change boxes, found ' + prices.length + ' + ' + pcts.length);
  }
  const place = (node, size) => {
    if (!node.dataset.baselineArtwork) node.dataset.baselineArtwork = node.dataset.baseline;
    node.dataset.baseline = String(getMetalsWeeklyPctBaseline(parseFloat(node.dataset.baselineArtwork), Number(node.dataset.size), size));
    if (node.textContent) alignTextToBaseline(node, parseFloat(node.dataset.baseline));
  };
  let common = Infinity;
  for (const node of prices) {
    node.textContent = String(values[node.dataset.field] ?? '').trim();
    if (node.textContent) common = Math.min(common, fitMetalsDailyNode(node));
  }
  const size = Number.isFinite(common) ? common : 48.49;
  for (const node of prices) { node.style.fontSize = size + 'px'; place(node, size); }
  for (const node of pcts) {
    node.textContent = normalizeMetalsDailyChangeEn(values[node.dataset.field]);
    place(node, node.textContent ? fitMetalsWeeklyPctNode(node) : Number(node.dataset.size));
  }
}

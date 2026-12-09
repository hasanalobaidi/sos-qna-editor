// v3.12.11 — «أسعار المعادن اليوم»: draw the three «نسبة التغير» boxes and the six prices.
// • a change is shown in the artwork form «0.56-» / «0.56» (normalizeMetalsDailyChange), fitted to its box;
// • the six prices share ONE size, as in the artwork: each is fitted to its box (a 4-digit gold or
//   platinum price must stay inside the maroon price bar), then all six take the smallest of those sizes,
//   so silver never stands bigger than gold.
// These boxes are data-field-managed, so set-fixed-infographic-values.js (and its 30-second refresh)
// never re-fits them on its own. One function per file (Rule A1).

import normalizeMetalsDailyChange from './normalize-metals-daily-change.js?v=20261026_1';
import fitMetalsDailyNode from './fit-metals-daily-node.js?v=20261026_1';

export default function renderMetalsDailyValues(values) {
  for (const key of ['change0', 'change1', 'change2']) {
    const node = document.querySelector('[data-field="' + key + '"]');
    if (!node) { console.warn('[QNA] «أسعار المعادن اليوم»: change box missing for ' + key); continue; }
    node.textContent = normalizeMetalsDailyChange(values[key]);
    fitMetalsDailyNode(node);
  }
  const prices = [...document.querySelectorAll('.md-price[data-field]')];
  let common = Infinity;
  for (const node of prices) {
    node.textContent = String(values[node.dataset.field] ?? '').trim();
    common = Math.min(common, fitMetalsDailyNode(node));
  }
  if (Number.isFinite(common)) for (const node of prices) node.style.fontSize = common + 'px';
}

// v3.12.96 — «أسعار المعادن اليوم» English Instagram: draw the three changes (English order, «- 0.56») and the six
// prices — all six at the smallest fitted size, as the Arabic copy (render-metals-daily-values.js) does.
// One function per file (Rule A1).

import normalizeMetalsDailyChangeEn from './normalize-metals-daily-change-en.js?v=20261031_1';
import fitMetalsDailyNode from './fit-metals-daily-node.js?v=20261026_1';

export default function renderMetalsDailyEnValues(values) {
  for (const key of ['change0', 'change1', 'change2']) {
    const node = document.querySelector('[data-field="' + key + '"]');
    if (!node) { console.warn('[QNA] Metal Prices (EN): change box missing for ' + key); continue; }
    node.textContent = normalizeMetalsDailyChangeEn(values[key]);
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

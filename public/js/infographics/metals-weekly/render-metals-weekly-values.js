// «أسعار المعادن في الأسبوع»: draw the six prices at ONE common size, as the artwork sets them (the daily
// «أسعار المعادن اليوم» rule): each is fitted to its box with the daily fitter (a 4-digit gold / platinum price must stay
// inside the price bar), then all six take the smallest size, so silver never stands bigger than gold. The boxes are
// data-field-managed, so the shared fill never re-fits them on its own. One function per file (Rule A1).

import fitMetalsDailyNode from '../metals-daily/fit-metals-daily-node.js?v=20261026_1';

export default function renderMetalsWeeklyValues(values) {
  const prices = [...document.querySelectorAll('.mw-price[data-field]')];
  if (prices.length !== 6) console.warn('[QNA] «أسعار المعادن في الأسبوع»: expected 6 price boxes, found ' + prices.length);
  let common = Infinity;
  for (const node of prices) {
    node.textContent = String(values[node.dataset.field] ?? '').trim();
    if (node.textContent) common = Math.min(common, fitMetalsDailyNode(node));
  }
  if (Number.isFinite(common)) for (const node of prices) node.style.fontSize = common + 'px';
}

// v3.13.62 — «أسعار المعادن في الأسبوع» (redesign): draw the managed values in two common sizes, as the artwork sets
// them: the six prices (start / end) share one size and the three change percentages another — each box is fitted with
// the daily fitter (a 4-digit gold price or «10.25-» must stay inside its bar / maroon box), then the group takes its
// smallest size, so silver never stands bigger than gold. Boxes are data-field-managed (the shared fill never re-fits
// them). Nothing is written when a value is empty. One function per file (Rule A1).
// v3.14.73 (Hasan, 26 Nov): the three % values are each fitted on their own with a margin (fit-metals-weekly-pct-node.js)
// — «1.35» / «1.28» keep the artwork's 40.94 px, a long «0.0015» alone gets smaller; the six prices keep one size.
// v3.14.74: a smaller % value is lifted so its digits stay centred in the box (get-metals-weekly-pct-baseline.js); the
// artwork baseline is kept in data-baseline-artwork, data-baseline holds the one in use (the font watch re-reads it).

import fitMetalsDailyNode from '../metals-daily/fit-metals-daily-node.js?v=20261026_1';
import fitMetalsWeeklyPctNode from './fit-metals-weekly-pct-node.js?v=20261126_pct_1';
import getMetalsWeeklyPctBaseline from './get-metals-weekly-pct-baseline.js?v=20261126_pct_2';
import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function renderMetalsWeeklyRangeValues(values) {
  const groups = [[...document.querySelectorAll('.mw-price[data-field]')], [...document.querySelectorAll('.mw-pct[data-field]')]];
  if (groups[0].length !== 6 || groups[1].length !== 3) {
    console.warn('[QNA] «أسعار المعادن في الأسبوع»: expected 6 price + 3 change boxes, found ' + groups[0].length + ' + ' + groups[1].length);
  }
  let common = Infinity;
  for (const node of groups[0]) {
    node.textContent = String(values[node.dataset.field] ?? '').trim();
    if (node.textContent) common = Math.min(common, fitMetalsDailyNode(node));
  }
  if (Number.isFinite(common)) for (const node of groups[0]) node.style.fontSize = common + 'px';
  for (const node of groups[1]) {
    node.textContent = String(values[node.dataset.field] ?? '').trim();
    if (!node.dataset.baselineArtwork) node.dataset.baselineArtwork = node.dataset.baseline;
    const size = node.textContent ? fitMetalsWeeklyPctNode(node) : Number(node.dataset.size);
    node.dataset.baseline = String(getMetalsWeeklyPctBaseline(parseFloat(node.dataset.baselineArtwork), Number(node.dataset.size), size));
    if (node.textContent) alignTextToBaseline(node, parseFloat(node.dataset.baseline));
  }
}

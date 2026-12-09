// v3.12.97 — «افتتاح البورصة» English Instagram (infographic-qse-index-en): stack the seven English sector lines in
// value order — biggest change on top, lowest at the bottom — exactly like the Arabic Instagram
// (qse-index/apply-qse-index-rows.js, same sorting get-stock-sector-rows.js), and write each value centred in the
// right end of its own line. A sector's line image (English name + gold icon) and its value always move together.
// Geometry from Hasan's English IDML (english/مؤشر البورصة - انجليزي.idml): lines start at x 442.8, first line at
// y 411.0, 56px lines (two-line sectors 3 and 4 are 85px), 43.7px gaps so seven lines end where the artwork's last
// one ends (y 1123.2). Value boxes 159.8px wide centred on x 939.7 (measured on the data-on export).
// One function per file (Rule A1).

import getStockSectorRows from '../get-stock-sector-rows.js';
import alignTextToBaseline from '../baseline/align-text-to-baseline.js';

export default function applyQseIndexEnRows(values) {
  const TOP = 411.0;
  const GAP = 43.7;
  const TALL = [3, 4];
  const BASE_SHORT = 41.2; // digits' baseline below a one-line row's top (data-on export)
  const BASE_TALL = 56.3; // same for the two-line rows
  const rows = getStockSectorRows(values);
  let y = TOP;
  for (const row of rows) {
    const height = TALL.includes(row.order) ? 85 : 56;
    const line = document.querySelector('.qe-row[data-sector="' + row.order + '"]');
    const value = document.querySelector('.qe-val[data-sector="' + row.order + '"]');
    if (!line || !value) {
      console.warn('[QNA] «افتتاح البورصة» EN: sector line or value box missing for sector ' + row.order);
      y += height + GAP;
      continue;
    }
    line.style.top = y + 'px';
    value.style.top = y + 'px';
    value.style.height = (height + 40) + 'px';
    value.textContent = row.text;
    let size = Number(value.dataset.size || 36.2);
    value.style.fontSize = size + 'px';
    while ((value.scrollHeight > value.clientHeight + 1 || value.scrollWidth > value.clientWidth + 1) && size > 14) {
      size -= 1;
      value.style.fontSize = size + 'px';
    }
    alignTextToBaseline(value, y + (height === 85 ? BASE_TALL : BASE_SHORT));
    y += height + GAP;
  }
}

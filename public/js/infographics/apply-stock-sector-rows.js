// v3.09.44 — «افتتاحية البورصة»: paint the sorted sector rows into the seven
// slots and colour each row by its sign (gold when up, white when down).
// One function per file (QNA rule).

import getStockSectorRows from './get-stock-sector-rows.js';

export default function applyStockSectorRows(rawValues) {
  const rows = getStockSectorRows(rawValues);
  for (let slot = 1; slot <= rows.length; slot++) {
    const row = rows[slot - 1];
    const pct = document.querySelector('.so-pct[data-row="' + slot + '"]');
    const name = document.querySelector('.so-name[data-row="' + slot + '"]');
    const colour = row.negative ? '#ffffff' : '#b79d6f';
    if (pct) {
      // Keep the number and its sign as one left-to-right run so a trailing
      // minus stays on the number, the way InDesign sets it.
      pct.textContent = row.text.replace(/[-\u2212]?\d[\d.,]*[-\u2212]?/, m => '\u2066' + m + '\u2069');
      pct.style.color = colour;
      let size = Number(pct.dataset.size || 36);
      pct.style.fontSize = size + 'px';
      while ((pct.scrollHeight > pct.clientHeight + 1 || pct.scrollWidth > pct.clientWidth + 1) && size > 14) {
        pct.style.fontSize = (--size) + 'px';
      }
    }
    if (name) {
      name.textContent = row.name;
      name.style.color = colour;
    }
  }
}

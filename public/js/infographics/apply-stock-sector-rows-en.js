// v3.10.39 — «افتتاحية البورصة (إنجليزي) - ستوري»: Paint sorted sector rows into
// slots and colour each row by its sign (gold when >= 0, white when < 0).
// One function per file (Rule A1).

import getStockSectorRowsEn from './get-stock-sector-rows-en.js';

export default function applyStockSectorRowsEn(rawValues) {
  const rows = getStockSectorRowsEn(rawValues);
  for (let slot = 1; slot <= rows.length; slot++) {
    const row = rows[slot - 1];
    const pct = document.querySelector('.so-pct[data-row="' + slot + '"]');
    const name = document.querySelector('.so-name[data-row="' + slot + '"]');
    const colour = row.negative ? '#ffffff' : '#c29d65';
    if (pct) {
      let formattedText = row.text;
      if (!formattedText.endsWith('%') && formattedText.trim()) {
        formattedText = formattedText.trim() + '%';
      }
      pct.textContent = formattedText;
      pct.style.color = colour;
      let size = Number(pct.dataset.size || 38);
      pct.style.fontSize = size + 'px';
      while ((pct.scrollHeight > pct.clientHeight + 1 || pct.scrollWidth > pct.clientWidth + 1) && size > 16) {
        pct.style.fontSize = (--size) + 'px';
      }
    }
    if (name) {
      name.textContent = row.name;
      name.style.color = colour;
      let size = Number(name.dataset.size || 34);
      name.style.fontSize = size + 'px';
      while ((name.scrollHeight > name.clientHeight + 1 || name.scrollWidth > name.clientWidth + 1) && size > 16) {
        name.style.fontSize = (--size) + 'px';
      }
    }
  }
}

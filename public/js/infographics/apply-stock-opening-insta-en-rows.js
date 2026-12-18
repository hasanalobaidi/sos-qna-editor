// v3.10.55 — «افتتاحية البورصة (إنجليزي) — إنستغرام»: paint the sorted sector rows (name left, % right),
// gold when the sector rose or is flat, white when it fell (as on the Arabic post), shrink-to-fit.
// One function per file (Rule A1).

import getStockOpeningInstaEnSectorRows from './get-stock-opening-insta-en-sector-rows.js?v=20261004_open_insta_en_1';

export default function applyStockOpeningInstaEnRows(rawValues) {
  const rows = getStockOpeningInstaEnSectorRows(rawValues);
  rows.forEach((row, index) => {
    const slot = index + 1;
    const colour = row.negative ? '#ffffff' : '#b79d70';
    const pct = document.querySelector('.so-pct[data-row="' + slot + '"]');
    const name = document.querySelector('.so-name[data-row="' + slot + '"]');
    if (!pct || !name) { console.warn('[QNA] stock opening EN insta: row ' + slot + ' missing'); return; }
    let text = row.text;
    if (text && !text.endsWith('%')) text += '%';
    [[pct, text], [name, row.name]].forEach(([node, value]) => {
      node.textContent = value;
      node.style.color = colour;
      let size = Number(node.dataset.size || 35);
      node.style.fontSize = size + 'px';
      while ((node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1) && size > 16) {
        node.style.fontSize = (--size) + 'px';
      }
    });
  });
}

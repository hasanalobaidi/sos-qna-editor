// v3.13.16 — «اغلاق البورصة» English Instagram: paint the change row (points left of «Value», percent right of it).
// Written the English way by the existing formatter (format-stock-closing-change-en.js): «24.460» / «-24.460»,
// «0.250%» / «-0.250%» (Hasan's English artwork). Same colour rule as the Arabic copy (apply-qse-closing-change.js):
// green #058843 on a rise, red #D2232A when either value carries a minus. One function per file (Rule A1).

import formatStockClosingChangeEn from '../format-stock-closing-change-en.js';

export default function applyQseClosingEnChange(pointsRaw, percentRaw) {
  const latin = v => String(v ?? '').replace(/[‎‏‪-‮⁦-⁩]/g, '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, '.').replace(/٬/g, ',').replace(/−/g, '-').trim();
  const points = latin(pointsRaw);
  const percent = latin(percentRaw);
  const colour = (points.includes('-') || percent.includes('-')) ? '#D2232A' : '#058843';
  for (const [id, text] of [['qeChangePts', formatStockClosingChangeEn(points, false)], ['qeChangePct', formatStockClosingChangeEn(percent, true)]]) {
    const node = document.getElementById(id);
    if (!node) {
      console.warn('[QNA] «اغلاق البورصة» English: change box missing: ' + id);
      continue;
    }
    node.textContent = text;
    node.style.color = colour;
    let size = Number(node.dataset.size || 28.4);
    node.style.fontSize = size + 'px';
    while ((node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1) && size > 14) {
      size -= 1;
      node.style.fontSize = size + 'px';
    }
  }
}

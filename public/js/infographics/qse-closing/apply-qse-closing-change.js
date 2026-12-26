// v3.12.10 — «اغلاق البورصة»: paint the «التغيير» row (points on the right, percent on the left).
// Hasan (26 Oct 2026): green when the index rises, red when it falls. Both values take the same colour;
// the row is red when either value carries a minus. Colours are the artwork's own swatches, measured on
// his data-on export: green #058843 (the «ارتفاع» counter), red #D2232A (the «انخفاض» counter).
// One function per file (Rule A1).

import formatQseClosingChange from './format-qse-closing-change.js';

export default function applyQseClosingChange(pointsRaw, percentRaw) {
  const points = formatQseClosingChange(pointsRaw, false);
  const percent = formatQseClosingChange(percentRaw, true);
  const colour = (points.negative || percent.negative) ? '#D2232A' : '#058843';
  for (const [id, value] of [['qcChangePts', points], ['qcChangePct', percent]]) {
    const node = document.getElementById(id);
    if (!node) {
      console.warn('[QNA] «اغلاق البورصة»: «التغيير» box missing: ' + id);
      continue;
    }
    node.textContent = value.text;
    node.style.color = colour;
    let size = Number(node.dataset.size || 28.4);
    node.style.fontSize = size + 'px';
    while ((node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1) && size > 14) {
      size -= 1;
      node.style.fontSize = size + 'px';
    }
  }
}

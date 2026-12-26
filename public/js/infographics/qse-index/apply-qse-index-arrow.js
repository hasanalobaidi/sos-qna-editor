// v3.12.08 — «افتتاح البورصة»: show the designer's green arrow (ربح) or red arrow (خسر), never both.
// Both images are in the page from the start, so the export never waits on an image swap.
// One function per file (Rule A1).

import isQseIndexArrowUp from './is-qse-index-arrow-up.js';

export default function applyQseIndexArrow(values) {
  const up = document.getElementById('qseArrowUp');
  const down = document.getElementById('qseArrowDown');
  if (!up || !down) {
    console.warn('[QNA] «افتتاح البورصة»: arrow images missing');
    return;
  }
  const isUp = isQseIndexArrowUp(values);
  up.style.display = isUp ? 'block' : 'none';
  down.style.display = isUp ? 'none' : 'block';
}

// v3.12.14 — Keep every `[data-baseline]` box on its design baseline whatever fills it: the editor
// (setAll), the export page's own first fill (it does not go through setAll), the shared 30-second refresh,
// and the moment the web font finishes loading. A MutationObserver re-aligns a box when its text changes;
// observer callbacks run before the page can be captured, so exports always see the aligned position.
// One function per file (Rule A1).

import alignTextToBaseline from './align-text-to-baseline.js';

export default function installBaselineWatch(root = document) {
  const boxes = Array.from(root.querySelectorAll('[data-baseline]'));
  const align = el => alignTextToBaseline(el, parseFloat(el.dataset.baseline));
  for (const el of boxes) {
    if (el.dataset.baselineWatch === '1') continue;
    el.dataset.baselineWatch = '1';
    new MutationObserver(() => align(el)).observe(el, { childList: true, characterData: true, subtree: true });
    align(el);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => boxes.forEach(align));
  // v3.12.27: a font that arrives after fonts.ready (the template filled with the fallback font) → place again.
  if (document.fonts && typeof document.fonts.addEventListener === 'function') document.fonts.addEventListener('loadingdone', () => boxes.forEach(align));
}

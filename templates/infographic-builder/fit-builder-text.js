// Puts a text box at its design size (v3.12.04: never shrunk), then moves it so its first baseline
// sits where InDesign put it. Measured in the browser that renders, so Mac, Windows and
// the server all land on the same baseline whatever their font metrics.
export function fitBuilderText(el) {
  const spec = el && el.__spec;
  if (!spec || el.classList.contains('is-hidden')) return;
  const apply = (size) => {
    el.style.fontSize = size + 'px';
    el.style.lineHeight = (spec.lead * size / spec.size) + 'px';
  };
  const size = spec.size;
  apply(size);
  el.style.transform = '';
  el.style.whiteSpace = '';
  // v3.12.04 bug fix — Hasan (2026-10-24): a text never changes its size by itself (editing, a copy, a resize).
  // Before, a text with more lines than its InDesign frame shrank to 70 % (one line: to 60 %) — e.g. the 2-line top
  // title of «3 عناوين بأسهم» with a third line, and its copies. Now the size stays: more lines grow downwards, and a
  // one-line text wider than its frame wraps onto the next line instead of shrinking.
  if (spec.lines === 1 && el.scrollWidth > el.clientWidth + 1) el.style.whiteSpace = 'pre-wrap';
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
  el.insertBefore(probe, el.firstChild);
  const baseline = probe.offsetTop;
  probe.remove();
  const target = spec.firstBase * size / spec.size - 0.5;
  el.style.transform = `translateY(${(target - baseline).toFixed(2)}px)`;
  el.dataset.fitSize = String(size);
}

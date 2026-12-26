// v3.11.01 — a number in its coloured box: ONE line at its design size (v3.12.04: no longer shrunk — the box widens),
// centred horizontally and vertically in the box whatever its length.
export function fitBuilderCenterText(el) {
  const spec = el && el.__spec;
  if (!spec || el.classList.contains('is-hidden')) return;
  const apply = (size) => {
    el.style.fontSize = size + 'px';
    el.style.lineHeight = size + 'px';
  };
  const size = spec.size; // v3.12.04 bug fix (Hasan 2026-10-24): never shrunk — its box widens instead (fit-builder-number-boxes.js)
  apply(size);
  el.style.transform = '';
  el.style.height = spec.box[3] + 'px';
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
  el.insertBefore(probe, el.firstChild);
  const baseline = probe.offsetTop;
  probe.remove();
  // digits / Arabic letters of DIN Black stand ≈ 0.72 em above the baseline: centre that height
  const target = spec.box[3] / 2 + size * 0.36;
  el.style.transform = `translateY(${(target - baseline).toFixed(2)}px)`;
  el.dataset.fitSize = String(size);
}

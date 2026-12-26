// v3.12.04 — Hasan (2026-10-24): a number in its coloured square («00», body-p10) never shrinks; when a longer number
// needs more room, the square widens from its centre (the number stays centred, the texts under it stay where they
// are). Runs after fitBuilderTextBackgrounds, which puts every unit back to its design geometry on each redraw, so a
// shorter number brings the design square back. Only units whose leader is a centred number (spec.fit 'center') with
// a picture square. Returns how many squares were widened.
export function fitBuilderNumberBoxes() {
  const px = (n) => n + 'px', num = (v) => parseFloat(v) || 0;
  let widened = 0;
  for (const unit of document.querySelectorAll('#builderTexts .builder-unit')) {
    const el = unit.querySelector(':scope > .builder-text[data-unit-leader]');
    const shape = unit.querySelector(':scope > img.builder-text-shape');
    if (!el || !shape || !el.__spec || el.__spec.fit !== 'center' || el.classList.contains('is-hidden')) continue;
    const dw = Math.ceil(el.scrollWidth + 12 - el.clientWidth); // 6 px air on each side
    if (dw <= 0) continue;
    unit.style.left = px(num(unit.style.left) - dw / 2);
    unit.style.width = px(num(unit.style.width) + dw);
    for (const child of unit.children) if (child.style) child.style.left = px(num(child.style.left) + dw / 2);
    for (const grow of [shape, el]) {
      grow.style.left = px(num(grow.style.left) - dw / 2);
      grow.style.width = px(num(grow.style.width) + dw);
    }
    widened++;
  }
  return widened;
}

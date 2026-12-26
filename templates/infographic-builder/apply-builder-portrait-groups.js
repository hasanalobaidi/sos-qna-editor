// v3.11.47 — Sizes every portrait group (group-builder-portrait-objects.js) to what is shown: the circle in the
// circle style, the cut-out figure + its objects in the cut-out style — so the canvas selection frame fits the
// visible portrait and «الحجم» grows from its centre. The elements inside are re-placed relative to the group.
// <photo>Hidden ('1') hides the whole portrait (canvas 🗑 / Delete; ↺ in «عناصر محذوفة من اللوحة»).
export function applyBuilderPortraitGroups(values = {}) {
  for (const group of document.querySelectorAll('.builder-portrait-group[data-portrait-group]')) {
    const key = group.dataset.portraitGroup;
    const items = [...group.children].filter((el) => el.__canvasBox);
    const circle = values[key + 'Style'] === 'circle';
    let shown = items.filter((el) => (circle ? el.classList.contains('builder-portrait-circle') : !el.classList.contains('builder-portrait-circle')));
    if (!shown.length) shown = items;
    if (!shown.length) continue;
    const x0 = Math.min(...shown.map((el) => el.__canvasBox.x));
    const y0 = Math.min(...shown.map((el) => el.__canvasBox.y));
    const x1 = Math.max(...shown.map((el) => el.__canvasBox.x + el.__canvasBox.w));
    const y1 = Math.max(...shown.map((el) => el.__canvasBox.y + el.__canvasBox.h));
    group.style.left = x0 + 'px';
    group.style.top = y0 + 'px';
    group.style.width = (x1 - x0) + 'px';
    group.style.height = (y1 - y0) + 'px';
    for (const el of items) {
      el.style.left = (el.__canvasBox.x - x0) + 'px';
      el.style.top = (el.__canvasBox.y - y0) + 'px';
    }
    const v = values[key + 'Hidden'];
    group.classList.toggle('is-hidden', v === true || v === '1');
  }
}

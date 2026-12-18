// v3.11.47 — Hasan (2026-10-19): the portrait circle must be selectable on the canvas, as its own object
// (separate from the اللقب / الاسم / المنصب group). Wraps a portrait's elements — cut-out objects, the cut-out
// slot and the circle — in ONE <div class="builder-portrait-group" data-field-unit="<photo key>">, so
// applyInfographicTextBoxLayout moves / sizes them together (<photo>BoxX / BoxY / BoxSize) and the canvas
// editor can pick it. Each element keeps its canvas box in el.__canvasBox; the group's own box (the visible
// style only) is set by apply-builder-portrait-groups.js.
export function groupBuilderPortraitObjects(layer, key, elements) {
  const group = document.createElement('div');
  group.className = 'builder-portrait-group';
  group.dataset.portraitGroup = key;
  group.dataset.fieldUnit = key;
  for (const el of elements) {
    if (!el) continue;
    el.__canvasBox = {
      x: parseFloat(el.style.left) || 0,
      y: parseFloat(el.style.top) || 0,
      w: parseFloat(el.style.width) || 0,
      h: parseFloat(el.style.height) || 0
    };
    group.append(el);
  }
  layer.append(group);
  return group;
}

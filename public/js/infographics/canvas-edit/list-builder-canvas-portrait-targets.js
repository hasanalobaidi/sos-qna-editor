// v3.11.47 — Hasan (2026-10-19): the portrait (circle or cut-out) is its own canvas object — select, drag, arrows,
// resize, delete like any other. One target per shown portrait group (templates/infographic-builder/
// group-builder-portrait-objects.js): { key: <photo key>, el, kind: 'portrait', label }.
function listBuilderCanvasPortraitTargets(doc, shown) {
  if (!doc) return [];
  const out = [];
  for (const el of doc.querySelectorAll('#builderPortraits .builder-portrait-group[data-portrait-group]')) {
    if (shown && !shown(el)) continue;
    out.push({ key: el.dataset.portraitGroup, el, kind: 'portrait', label: 'الصورة الشخصية' });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasPortraitTargets = listBuilderCanvasPortraitTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasPortraitTargets;

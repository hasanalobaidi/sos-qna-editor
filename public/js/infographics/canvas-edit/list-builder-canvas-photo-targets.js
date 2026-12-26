// v3.11.48 — Hasan (2026-10-19): every image box can be selected, and the lower photo is ONE object (photo box + its
// frame line, templates/infographic-builder/group-builder-photo-objects.js): { key, el, kind: 'photo', label } —
// moved / sized / hidden through <key>BoxX / BoxY / BoxSize / Hidden. Portraits: list-builder-canvas-portrait-targets.js.
function listBuilderCanvasPhotoTargets(doc, shown) {
  if (!doc) return [];
  const out = [];
  for (const el of doc.querySelectorAll('#builderPhotos .builder-photo-group[data-photo-group]')) {
    if (shown && !shown(el)) continue;
    out.push({ key: el.dataset.photoGroup, el, kind: 'photo', label: (el.__spec && el.__spec.label) || 'الصورة' });
  }
  return out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasPhotoTargets = listBuilderCanvasPhotoTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasPhotoTargets;

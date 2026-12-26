// v3.11.20 — Everything on the builder canvas that can be edited directly, top first:
// text units (a text + its linked objects / its number's texts), single texts, then free objects.
// Hidden ones are skipped. Returns [{ key, el, kind: 'unit' | 'text' | 'object', label }].
function listBuilderCanvasTargets(doc) {
  if (!doc) return [];
  const out = [];
  const shown = (el) => el.isConnected && el.getClientRects().length > 0 && !el.classList.contains('is-hidden');
  for (const el of doc.querySelectorAll('#builderTexts .builder-unit[data-key]')) {
    if (shown(el)) out.push({ key: el.dataset.key, el, kind: 'unit' });
  }
  for (const el of doc.querySelectorAll('#builderTexts > .builder-text[data-key]')) {
    if (shown(el)) out.push({ key: el.dataset.key, el, kind: 'text' });
  }
  out.push(...(window.QNA.listBuilderCanvasPortraitTargets?.(doc, shown) || [])); // v3.11.47: the portrait = its own object
  out.push(...(window.QNA.listBuilderCanvasPhotoTargets?.(doc, shown) || [])); // v3.11.48: the lower photo too
  const objects = [...doc.querySelectorAll('#builderDecor .builder-object[data-object-key]')].reverse(); // last drawn = on top
  for (const el of objects) {
    if (shown(el)) out.push({ key: el.dataset.objectKey, el, kind: 'object', label: el.__spec && el.__spec.label });
  }
  return window.QNA.consolidateLinkedPortraitTargets?.(out, doc) || out;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listBuilderCanvasTargets = listBuilderCanvasTargets;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listBuilderCanvasTargets;

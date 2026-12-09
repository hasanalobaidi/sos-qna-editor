function getLinkedPortraitCanvasKey(key) {
  const doc = window.QNA.getBuilderCanvasDoc?.();
  const group = doc && Array.from(doc.querySelectorAll('#builderPortraits .builder-linked-portrait-half')).find(el=>el.dataset.linkedCaption===key);
  return group?.dataset.linkedPortrait || key;
}
window.QNA ||= {};
window.QNA.getLinkedPortraitCanvasKey = getLinkedPortraitCanvasKey;

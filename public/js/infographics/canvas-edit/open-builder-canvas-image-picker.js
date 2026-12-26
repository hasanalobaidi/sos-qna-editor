// v3.11.48 — «📷 الصورة» on the canvas bar: opens the file picker of that image's panel input (#info_image_<key>)
// and brings its options into view. Returns false when the input is missing.
function openBuilderCanvasImagePicker(key) {
  const QNA = window.QNA || {};
  const input = document.getElementById('info_image_' + key);
  if (!input) { console.warn('[QNA] canvas image: no input for', key); return false; }
  QNA.focusBuilderPanelImage?.(key);
  input.click();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.openBuilderCanvasImagePicker = openBuilderCanvasImagePicker;
}
if (typeof module !== 'undefined' && module.exports) module.exports = openBuilderCanvasImagePicker;

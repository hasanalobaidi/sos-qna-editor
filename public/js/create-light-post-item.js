// v3.14.227 (Hasan: the draft must not slow the editor) — the post as it is now, with a small copy of its photo, so that drawing it costs
// almost nothing. The big photo is read and made smaller by the browser in the background, not on the editor's own thread.
// Returns { item, release() }; release() frees the copy.
async function createLightPostItem(maxWidth) {
  const url = state.imageUrl;
  const response = await fetch(url, { cache: 'force-cache' });
  if (!response.ok) throw new Error(`photo ${response.status}`);
  const source = await response.blob();
  const small = await createImageBitmap(source, { resizeWidth: maxWidth, resizeQuality: 'medium' });
  const canvas = document.createElement('canvas');
  canvas.width = small.width;
  canvas.height = small.height;
  const draw = canvas.getContext('2d');
  draw.fillStyle = '#ffffff'; // transparent parts are white, like in the post
  draw.fillRect(0, 0, canvas.width, canvas.height);
  draw.drawImage(small, 0, 0);
  small.close();
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error('small photo not made');
  const copy = URL.createObjectURL(blob);
  const item = buildCurrentPreviewItem(); // editor.js — read now, after the waiting above
  if (item.imageUrl !== url) { URL.revokeObjectURL(copy); throw new Error('photo changed meanwhile'); }
  return { item: Object.assign(item, { imageUrl: copy }), release: () => URL.revokeObjectURL(copy) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createLightPostItem = createLightPostItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createLightPostItem;

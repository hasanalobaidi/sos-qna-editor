// v3.10.87 — The first PNG / JPEG / WebP image in a paste event's clipboard data (Hasan: the reference
// image should also accept pasting from the clipboard). Returns a File (a pasted bitmap without a name
// gets «reference.<ext>») or null when the clipboard holds no supported image — text pastes are left
// alone so typing in the description box is never affected.
function getClipboardImageFile(event) {
  const data = event && event.clipboardData;
  if (!data) return null;
  const items = Array.from(data.items || []);
  for (const item of items) {
    if (item.kind !== 'file' || !/^image\/(png|jpeg|webp)$/.test(item.type)) continue;
    const file = item.getAsFile();
    if (!file) continue;
    if (file.name) return file;
    const ext = item.type === 'image/jpeg' ? 'jpg' : item.type.split('/')[1];
    return new File([file], `reference.${ext}`, { type: item.type });
  }
  const files = Array.from(data.files || []);
  return files.find((file) => /^image\/(png|jpeg|webp)$/.test(file.type)) || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getClipboardImageFile = getClipboardImageFile;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getClipboardImageFile;

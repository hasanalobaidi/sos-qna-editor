// «إزالة شعار قنا» — sends the approved photos (one or more) up to the main upload box, like a normal upload (v3.14.218, Hasan):
// first = main image, the others = secondary image-only posts. They replace the images that are there now, except in a post with several
// photos that holds their originals: there each one replaces only its own original (v3.14.226). Returns how many were sent.
// stopped(): true when the list was cleared meanwhile → nothing is sent.
async function sendApprovedLogoRemoverItems(items, stopped) {
  const QNA = window.QNA;
  if (typeof window.uploadFiles !== 'function') throw new Error('uploadFiles missing');
  const placed = await QNA.replacePostPhotos(items, stopped);
  if (placed !== null) return placed;
  const files = [];
  for (const item of items) {
    const file = await QNA.exportLogoRemoverFile(item);
    // two photos may have the same name and size: a different time keeps the editor from taking them for one file
    files.push(Object.assign(new File([file], file.name, { type: file.type, lastModified: Date.now() + files.length }), { fromAiBox: true }));
  }
  if (!files.length || (stopped && stopped())) return 0;
  const before = state.imageUrl;
  await window.uploadFiles(files, { append: false });
  QNA.linkPostPhotos(items, before);
  return files.length;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendApprovedLogoRemoverItems = sendApprovedLogoRemoverItems;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendApprovedLogoRemoverItems;

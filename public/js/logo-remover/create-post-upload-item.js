// «تحرير النص والصورة مع AI» — a photo uploaded in the upper «الصورة» box → an item of this box, ready for an edit when needed
// (v3.14.226, Hasan). Nothing is scanned or changed by itself. file: as it was uploaded; url: its address in the post (item.postUrl).
async function createPostUploadItem(file, url) {
  let photo = file;
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { // a PDF: the server made a picture of it
    const response = await fetch(url);
    if (!response.ok) throw new Error(window.QNA.getLogoRemoverText('offline'));
    const blob = await response.blob();
    const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
    photo = new File([blob], `${String(file.name || 'photo').replace(/\.[^.]+$/, '')}.${ext}`, { type: blob.type });
  }
  const item = await window.QNA.createLogoRemoverItem(photo);
  item.status = 'fromAbove';
  item.postUrl = url;
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.createPostUploadItem = createPostUploadItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = createPostUploadItem;

// Helium chat — the photo that is in the post now → a list item, without a logo scan (v3.14.221). null = the post has no photo.
async function takePostPhotoItem() {
  const url = typeof state !== 'undefined' && state ? state.imageUrl : ''; // state: editor.js
  if (!url) return null;
  const response = await fetch(url);
  if (!response.ok) throw new Error(window.QNA.getLogoRemoverText('offline'));
  const blob = await response.blob();
  const ext = { 'image/png': 'png', 'image/webp': 'webp' }[blob.type] || 'jpg';
  const item = await window.QNA.createLogoRemoverItem(new File([blob], `post-photo.${ext}`, { type: blob.type }));
  item.status = 'fromPost';
  item.postUrl = url;
  return item;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.takePostPhotoItem = takePostPhotoItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = takePostPhotoItem;

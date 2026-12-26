// «تحرير النص والصورة مع AI» — after items went up as a normal upload: remember which photo of the post each one is (v3.14.226).
// Only when all of them arrived; otherwise the order is not certain and nothing is linked.
function linkPostPhotos(items, before) {
  if (!state.imageUrl || state.imageUrl === before) return;
  const link = (item, url) => { item.postUrl = url; item.postEdited = item.patches.length > 0; };
  if (items.length === 1 && multiImages.length < 2) link(items[0], state.imageUrl);
  else if (multiImages.length === items.length) items.forEach((item, index) => link(item, multiImages[index].url));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.linkPostPhotos = linkPostPhotos;
}
if (typeof module !== 'undefined' && module.exports) module.exports = linkPostPhotos;

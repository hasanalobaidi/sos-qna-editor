// «إزالة شعار قنا» — every version of a photo, oldest first: the original, after each edit, and the photo as it is now (the item itself).
// Older ones are light copies that can be drawn and exported like an item (v3.14.225, Hasan: use any version in the post).
function listLogoRemoverVersions(item) {
  const versions = [item];
  let { image, width, height, patches } = item;
  while (patches.length) {
    const last = patches[patches.length - 1];
    if (last.previous) ({ image, width, height, patches } = last.previous); // before it changed its size
    else patches = patches.slice(0, -1);
    versions.unshift(Object.assign({}, item, { image, width, height, patches, thumbs: {}, area: null }));
  }
  return versions;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listLogoRemoverVersions = listLogoRemoverVersions;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listLogoRemoverVersions;

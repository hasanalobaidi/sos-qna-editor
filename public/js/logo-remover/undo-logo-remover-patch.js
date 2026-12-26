// «إزالة شعار قنا» — takes back the last change of a photo, or all of them (all = true). An extended photo gets its old size back.
function undoLogoRemoverPatch(item, all) {
  do {
    const patch = item.patches.pop();
    if (patch && patch.previous) Object.assign(item, patch.previous);
  } while (all && item.patches.length);
  item.thumbs = {};
  item.area = null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.undoLogoRemoverPatch = undoLogoRemoverPatch;
}
if (typeof module !== 'undefined' && module.exports) module.exports = undoLogoRemoverPatch;

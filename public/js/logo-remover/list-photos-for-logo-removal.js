// «تحرير النص والصورة مع AI» — the photos that «إزالة شعار قنا من كل الصور» works on (v3.14.232, Hasan): not yet checked for the logo and
// without any edit, so nothing already done is lost. Photos in work, AI-made or already checked are left out.
function listPhotosForLogoRemoval(items) {
  return items.filter((item) => !item.busy && !item.generated && !item.patches.length && ['fromAbove', 'fromPost', 'original', 'failed'].includes(item.status));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.listPhotosForLogoRemoval = listPhotosForLogoRemoval;
}
if (typeof module !== 'undefined' && module.exports) module.exports = listPhotosForLogoRemoval;

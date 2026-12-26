// «تحرير النص والصورة مع AI» — does the post already show this photo exactly as it is here (unedited)? Then «إدراج في المنشور» has nothing
// to do and stays grey; it becomes active with the first edit (v3.14.226, Hasan). item: a photo or one version of it. state, multiImages: editor.js.
function isPhotoAlreadyInPost(item) {
  if (!item.postUrl || item.patches.length || item.postEdited) return false; // postEdited: the post shows an edited version of it
  return state.imageUrl === item.postUrl || multiImages.some((one) => one.url === item.postUrl);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isPhotoAlreadyInPost = isPhotoAlreadyInPost;
}
if (typeof module !== 'undefined' && module.exports) module.exports = isPhotoAlreadyInPost;

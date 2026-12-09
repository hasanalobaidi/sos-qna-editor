// Blank-export guard: if the post is supposed to contain a user photo but the
// preview iframe's #userPhoto has not finished loading, throw a clear bilingual
// error instead of silently exporting a post with a missing image.
window.QNA = window.QNA || {};

window.QNA.assertPreviewImageReady = function assertPreviewImageReady(previewFrame, expectedImageUrl, lang = 'en') {
  if (!expectedImageUrl) return;
  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (!doc) return;
  const photo = doc.getElementById('userPhoto');
  if (!photo) return; // template without a user photo element
  const ready = photo.src && photo.complete && photo.naturalWidth > 0;
  if (!ready) {
    throw new Error(lang === 'ar'
      ? 'الصورة لم تكتمل التحميل بعد — أعد محاولة التصدير'
      : 'The image has not finished loading yet — please retry the export');
  }
};

// «إزالة شعار قنا» — runs an upload to the main image box and logs what really arrived there (v3.14.219): the editor's uploadFiles does
// not report a failed upload, but every arrived photo gets a new address. items: the photos; upload(): sends them, → false when stopped, or how many arrived.
async function logLogoRemoverSent(items, upload) {
  const before = state.imageUrl;
  const result = await upload();
  if (result === false) return false;
  const arrived = typeof result === 'number' ? result : state.imageUrl && state.imageUrl !== before ? Math.min(items.length, multiImages.length || 1) : 0;
  window.QNA.logLogoRemoverActivity('sent_to_post', null, {
    file: items.map((item) => item.name).join(', '), count: arrived, total: items.length,
    detail: arrived ? (arrived > 1 ? 'first = main image, the rest = secondary posts' : '') : 'upload failed'
  });
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.logLogoRemoverSent = logLogoRemoverSent;
}
if (typeof module !== 'undefined' && module.exports) module.exports = logLogoRemoverSent;

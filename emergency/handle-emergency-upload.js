// sos-qna-editor — '/api/upload' without a server: the photo never leaves the device. It gets a blob:
// URL that the editor and its same-site preview frame can both read. Same limits as the server for
// the types the browser can open itself: JPG / PNG / WEBP, at most 30 MB. PDF needs the server.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.handleUpload = function handleEmergencyUpload(body) {
    var file = body && typeof body.get === 'function' ? body.get('photo') : null;
    if (!file || typeof file.size !== 'number') return em.jsonResponse(400, { error: 'no file' });
    var type = String(file.type || '').toLowerCase();
    var name = String(file.name || '').toLowerCase();
    var okType = /^image\/(jpeg|png|webp)$/.test(type) || /\.(jpe?g|png|webp)$/.test(name);
    if (!okType) {
      return em.jsonResponse(415, { error: 'نسخة الطوارئ تقبل صور JPG و PNG و WEBP فقط (PDF يحتاج النسخة الرئيسية)' });
    }
    if (file.size > 30 * 1024 * 1024) return em.jsonResponse(413, { error: 'الصورة أكبر من 30 ميغابايت' });
    return em.jsonResponse(200, { url: URL.createObjectURL(file), convertedFromPdf: false, emergency: true });
  };
})();

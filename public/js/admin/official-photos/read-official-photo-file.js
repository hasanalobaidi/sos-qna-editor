window.QNA = window.QNA || {};

// v3.11.86 — reads a picture chosen in the Admin panel into what the server expects (a data URL)
// and measures it, so the box can say how big the photo is before it is uploaded.
// Refuses anything but PNG / JPG / WEBP and files over 20 MB (the JSON body limit is 60 MB and
// base64 adds a third). Resolves { ok, dataUrl, width, height, baseName } or { ok: false, error }.
window.QNA.readOfficialPhotoFile = function readOfficialPhotoFile(file) {
  return new Promise((resolve) => {
    if (!file) { resolve({ ok: false, error: 'لم يتم اختيار ملف.' }); return; }
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type || '')) {
      resolve({ ok: false, error: 'الصيغ المسموحة: PNG أو JPG أو WEBP فقط.' });
      return;
    }
    if (file.size > 20 * 1024 * 1024) { resolve({ ok: false, error: 'الملف أكبر من 20 ميغابايت.' }); return; }
    const reader = new FileReader();
    reader.onerror = () => resolve({ ok: false, error: 'تعذّرت قراءة الملف.' });
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => resolve({
        ok: true,
        dataUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
        baseName: String(file.name || '').replace(/\.[^.]+$/, '').trim()
      });
      img.onerror = () => resolve({ ok: false, error: 'الملف ليس صورة صالحة.' });
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
};

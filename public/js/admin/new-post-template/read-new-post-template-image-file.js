window.QNA = window.QNA || {};

// v3.13.45 — reads a background chosen in «🆕 New Post Template» into a data URL and measures it.
// PNG / JPG / WEBP, at most 20 MB, and 4:5 like the post (1080×1350) — the server checks the same rules.
// Resolves { ok, dataUrl, width, height, warning } or { ok: false, error }.
window.QNA.readNewPostTemplateImageFile = function readNewPostTemplateImageFile(file) {
  return new Promise((resolve) => {
    if (!file) { resolve({ ok: false, error: 'لم يتم اختيار ملف.' }); return; }
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type || '')) {
      resolve({ ok: false, error: 'الصيغ المسموحة للخلفية: PNG أو JPG أو WEBP فقط.' });
      return;
    }
    if (file.size > 20 * 1024 * 1024) { resolve({ ok: false, error: 'ملف الخلفية أكبر من 20 ميغابايت.' }); return; }
    const reader = new FileReader();
    reader.onerror = () => resolve({ ok: false, error: 'تعذّرت قراءة الملف.' });
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (Math.abs(w * 5 - h * 4) > Math.max(8, w * 0.02)) {
          resolve({ ok: false, error: `أبعاد الخلفية ${w}×${h} — المطلوب نسبة 4:5 (1080×1350).` });
          return;
        }
        resolve({ ok: true, dataUrl, width: w, height: h,
          warning: (w !== 1080 || h !== 1350) ? `الأبعاد ${w}×${h} — تعمل، والأفضل 1080×1350 تماماً.` : '' });
      };
      img.onerror = () => resolve({ ok: false, error: 'الملف ليس صورة صالحة.' });
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
};

// v3.11.00 — «رفع خلفية الإنفوجرافيك» (Hasan 2026-10-17: upload a custom background, same size as the
// infographic, 4:5). Checks the picture is 4:5 (±1 %) and at least 800 px wide, then draws it at exactly
// 1080×1350 (never stretched, never cropped). Resolves { dataUrl } or { error } (Arabic message).
async function prepareInfographicBackgroundUpload(file) {
  const QNA = window.QNA || {};
  if (!file) return { error: 'لم يتم اختيار صورة.' };
  if (!/^image\/(jpeg|png|webp)$/i.test(file.type || '')) return { error: 'الصيغة غير مدعومة — استخدم JPG أو PNG أو WebP.' };
  if (file.size > 25 * 1024 * 1024) return { error: 'الصورة أكبر من 25 ميغابايت.' };
  let img;
  try {
    img = await QNA.loadImageElement(await QNA.readFileAsDataUrl(file));
  } catch (error) {
    console.warn('[QNA] background upload: image could not be read', error);
    return { error: 'تعذرت قراءة الصورة.' };
  }
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (!w || !h) return { error: 'تعذرت قراءة أبعاد الصورة.' };
  if (Math.abs(w / h - 0.8) > 0.008) {
    return { error: `مقاس الصورة ${w}×${h} — يجب أن تكون بنسبة 4:5 مثل الإنفوجرافيك (1080×1350).` };
  }
  if (w < 800) return { error: `الصورة صغيرة (${w}×${h}) — المطلوب 1080×1350 (أو 800×1000 على الأقل).` };
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, 1080, 1350);
  return { dataUrl: canvas.toDataURL('image/jpeg', 0.92), width: w, height: h };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.prepareInfographicBackgroundUpload = prepareInfographicBackgroundUpload;
}
if (typeof module !== 'undefined' && module.exports) module.exports = prepareInfographicBackgroundUpload;

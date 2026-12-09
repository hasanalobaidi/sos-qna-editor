window.QNA = window.QNA || {};

// Uploads the transparent cut-out canvas as a PNG through the normal photo upload route; returns its URL.
window.QNA.uploadCutoutPng = async function uploadCutoutPng(canvas) {
  const blob = await new Promise((resolve, reject) => canvas.toBlob(b => (b ? resolve(b) : reject(new Error('تعذر إنشاء PNG'))), 'image/png'));
  const body = new FormData();
  body.append('photo', blob, 'portrait-cutout.png');
  const response = await fetch('/api/upload', { method: 'POST', body });
  if (!response.ok) throw new Error('تعذر رفع الصورة المفرغة');
  const data = await response.json();
  if (!data.url) throw new Error('رابط الصورة غير متاح');
  return data.url;
};

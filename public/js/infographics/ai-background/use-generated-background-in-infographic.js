// v3.11.35 — Hasan (2026-10-19): «🖼️ استخدام» in «🪄 الخلفيات المولّدة — تنزيل» puts that picture on the
// infographic as its background.
//   • «محفوظة» (a saved 1080×1350 plate) → applied as it is (applyInfographicBackground).
//   • «مولّدة» (a raw generated picture, not saved yet) → drawn at 1080×1350 (cover, centred), saved to the
//     shared list like the generator's «حفظ», then applied (applyGeneratedBackgroundChoice).
// In the 3-part builder the picture becomes the lower part («صورة الخلفية كاملة») — a lower part is never
// drawn on a picture (keep-builder-lower-part-off-image.js). Resolves true when applied.
async function useGeneratedBackgroundInInfographic(item) {
  const QNA = window.QNA || {};
  if (!item || !item.url) return false;
  if (!String((window.state && window.state.template) || '').startsWith('infographic-')) {
    window.alert('افتح إنفوجرافيك أولاً ثم اختر «استخدام».');
    return false;
  }
  if (item.kind === 'saved') {
    let bg = typeof window.findInfographicBackground === 'function' ? window.findInfographicBackground(item.url) : null;
    if ((!bg || bg.url !== item.url) && typeof QNA.fetchGeneratedBackgrounds === 'function') {
      try { await QNA.fetchGeneratedBackgrounds(); } catch (error) { /* keep going */ }
      bg = window.findInfographicBackground(item.url);
    }
    if (!bg || bg.url !== item.url) { window.alert('تعذر العثور على الخلفية المحفوظة.'); return false; }
    window.applyInfographicBackground(bg.id);
    if (typeof QNA.keepBuilderLowerPartOffImage === 'function') await QNA.keepBuilderLowerPartOffImage('background');
    return true;
  }
  let dataUrl;
  try {
    const blob = await (await fetch(item.url, { credentials: 'same-origin' })).blob();
    const objectUrl = URL.createObjectURL(blob);
    const img = await QNA.loadImageElement(objectUrl);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    const scale = Math.max(1080 / img.naturalWidth, 1350 / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (1080 - w) / 2, (1350 - h) / 2, w, h);
    URL.revokeObjectURL(objectUrl);
    dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  } catch (error) {
    console.warn('[QNA] use generated background: picture not readable', error);
    window.alert('تعذرت قراءة الصورة (قد تكون حُذفت بعد 24 ساعة).');
    return false;
  }
  const result = await QNA.requestAiBackgroundJson('/api/infographics/ai-background/save', {
    imageData: dataUrl,
    nameAr: String(item.label || 'خلفية مولّدة').slice(0, 60),
    prompt: String(item.label || ''),
    provider: 'generated',
    model: 'generated',
    officialSources: []
  });
  if (!result.ok || !result.data || !result.data.success) {
    window.alert((result.data && result.data.error) || 'تعذر حفظ الخلفية.');
    return false;
  }
  QNA.applyGeneratedBackgroundChoice(result.data.background);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.useGeneratedBackgroundInInfographic = useGeneratedBackgroundInInfographic;
}
if (typeof module !== 'undefined' && module.exports) module.exports = useGeneratedBackgroundInInfographic;

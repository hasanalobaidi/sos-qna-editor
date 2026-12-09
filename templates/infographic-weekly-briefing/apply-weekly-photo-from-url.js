// v3.10.63 (bug fix) — الإحاطة الأسبوعية export lost the speaker photo's «حجم الصورة» and
// «موضع الصورة» (Hasan: "i place the image, set the position and size, but when i export the
// image edits did not apply").
//
// Cause: the two setters (set-weekly-image-scale.js / set-weekly-image-offset.js) only received
// their values through setAll(), which the editor calls on the live preview. The export renders
// a fresh copy of this page from the URL and never calls setAll(), so the photo came out at
// 100 % with no offset. The values are in the URL already (`infographicFields`, written by
// write-infographic-preview-params.js); this reads them on load and hands them to the setters.
// Loaded after both setters by the Arabic template and its English / LTR edition.
export function applyWeeklyPhotoFromUrl() {
  let fields = null;
  try { fields = JSON.parse(new URLSearchParams(location.search).get('infographicFields') || 'null'); } catch (_) { fields = null; }
  if (!fields || typeof fields !== 'object') return;
  const api = window.QNA || {};
  if (fields.imageScale !== undefined && fields.imageScale !== '') {
    api._imageScale = fields.imageScale;
    if (typeof api.setImageScale === 'function') api.setImageScale(fields.imageScale);
    else console.warn('[QNA] applyWeeklyPhotoFromUrl: setImageScale missing');
  }
  if (fields.imageOffsetY !== undefined && fields.imageOffsetY !== '') {
    api._imageOffsetY = fields.imageOffsetY;
    if (typeof api.setImageOffsetY === 'function') api.setImageOffsetY(fields.imageOffsetY);
    else console.warn('[QNA] applyWeeklyPhotoFromUrl: setImageOffsetY missing');
  }
}

if (typeof window !== 'undefined') applyWeeklyPhotoFromUrl();

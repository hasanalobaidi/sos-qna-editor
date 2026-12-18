// v3.14.157 — inserts one official portrait (معاليه / وزير الدفاع) from the portraits box.
// Same pipeline as the Amir button (applyUnAmirOfficialPhoto): applyImageUrl with auto height,
// photo mode, centred, 100 %, logged, then the box's ✓ badge is refreshed.
async function applyOfficialPortraitPhoto(url, label) {
  if (!url || typeof window === 'undefined') return;
  if (window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(url, { autoHeight: true, skipLogoCheck: true });
  }
  if (window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }
  if (typeof window.setImageX === 'function') window.setImageX(50);
  if (typeof window.setImageY === 'function') window.setImageY(0);
  if (typeof window.setPicScale === 'function') window.setPicScale(100);
  if (typeof window.logActivity === 'function') {
    window.logActivity('official_portrait_applied', { template: (window.state && window.state.template) || '', name: label || '', url });
  }
  if (typeof window.setStatus === 'function') {
    const isAr = (window.uiLang || 'ar') === 'ar';
    window.setStatus(isAr ? `تم إدراج الصورة الرسمية: ${label || ''}` : 'Official portrait applied', 'success');
  }
  if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
    window.QNA.applyUnAmirOfficialPhotoAvailability(window.state && window.state.template);
  }
  if (typeof window.syncPreview === 'function') window.syncPreview();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.applyOfficialPortraitPhoto = applyOfficialPortraitPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyOfficialPortraitPhoto;
}

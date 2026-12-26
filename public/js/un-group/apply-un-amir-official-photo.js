// Applies His Highness the Amir official photo to the current UN Amir post template.
// Handled through the standard applyImageUrl pipeline to maintain consistent preview,
// canvas rendering, scaling, auto height, activity logging, and export.
async function applyUnAmirOfficialPhoto() {
  const getUrl = (typeof window !== 'undefined' && window.QNA && window.QNA.getUnAmirOfficialPhotoUrl)
    || (typeof window !== 'undefined' && window.getUnAmirOfficialPhotoUrl);
  const url = getUrl ? getUrl() : '/sos-qna-editor/gov-logos-static/%D8%B5%D9%88%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9/%D8%A7%D9%84%D8%A7%D9%85%D9%8A%D8%B1%20%D8%B1%D8%B3%D9%85%D9%8A%D8%A9.jpeg';

  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.applyImageUrl === 'function') {
    await window.QNA.applyImageUrl(url, { autoHeight: true, skipLogoCheck: true });
  }

  if (typeof window !== 'undefined' && window.state) {
    window.state.logoMode = false;
    window.state.photoHeightManual = false;
  }

  if (typeof window !== 'undefined') {
    if (typeof window.setImageX === 'function') window.setImageX(50);
    if (typeof window.setImageY === 'function') window.setImageY(0);
    if (typeof window.setPicScale === 'function') window.setPicScale(100);
    if (typeof window.logActivity === 'function') {
      window.logActivity('amir_official_photo_applied', {
        template: (window.state && window.state.template) || 'un-ameer-post',
        url
      });
    }
    if (typeof window.setStatus === 'function') {
      const isAr = (window.uiLang || 'ar') === 'ar';
      window.setStatus(isAr ? 'تم إدراج الصورة الرسمية لسمو الأمير بنجاح' : 'Amir official photo applied successfully', 'success');
    }
    if (window.QNA && typeof window.QNA.applyUnAmirOfficialPhotoAvailability === 'function') {
      window.QNA.applyUnAmirOfficialPhotoAvailability(window.state && window.state.template);
    }
    if (typeof window.syncPreview === 'function') {
      window.syncPreview();
    }
  }
}

if (typeof window !== 'undefined') {
  window.applyUnAmirOfficialPhoto = applyUnAmirOfficialPhoto;
  window.QNA = window.QNA || {};
  window.QNA.applyUnAmirOfficialPhoto = applyUnAmirOfficialPhoto;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyUnAmirOfficialPhoto;
}

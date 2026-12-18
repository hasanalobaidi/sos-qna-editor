// Controls the availability of the Amir Official Photo section in the sidebar.
// Visible on un-ameer-post, amir-post (Amir Anabi / الأمير ومعاليه والعائلة الحاكمة), and amir-post-grey.
// Strictly hidden on all other templates.
// Also synchronizes the active badge when the official photo is currently active.
function applyUnAmirOfficialPhotoAvailability(template) {
  const currentTemplate = template || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  // v3.14.157: the box now holds the three official portraits → the wider template list.
  const isEligible = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isOfficialPortraitsTemplate === 'function')
    ? window.QNA.isOfficialPortraitsTemplate(currentTemplate)
    : (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isAmirOfficialPhotoTemplate === 'function')
    ? window.QNA.isAmirOfficialPhotoTemplate(currentTemplate)
    : (currentTemplate === 'un-ameer-post' || currentTemplate === 'un-npt-df2026-amir' || currentTemplate === 'un-npt-qnd2026-amir' || currentTemplate === 'amir-post' || currentTemplate === 'amir-post-grey');
  const section = (typeof document !== 'undefined')
    ? (document.getElementById('unAmeerOfficialPhotoSection') || document.querySelector('.un-ameer-official-photo-section'))
    : null;

  if (section) {
    section.hidden = !isEligible;
    section.style.display = isEligible ? '' : 'none';
  }
  // v3.14.194: QND general news → box below the photo upload; QND Amir → Amir card only.
  if (isEligible && typeof window !== 'undefined' && window.QNA && typeof window.QNA.applyOfficialPortraitsLayout === 'function') {
    window.QNA.applyOfficialPortraitsLayout(currentTemplate);
  }

  const badge = (typeof document !== 'undefined') ? document.getElementById('amirOfficialPhotoActiveBadge') : null;
  if (badge) {
    const currentUrl = (typeof window !== 'undefined' && window.state && window.state.imageUrl) || '';
    let decoded = '';
    try {
      decoded = decodeURIComponent(currentUrl);
    } catch (_) {
      decoded = currentUrl;
    }
    const fileName = decoded.split('/').pop() || '';
    const isPortrait = window.QNA && typeof window.QNA.isOfficialPortraitPhoto === 'function'
      ? window.QNA.isOfficialPortraitPhoto(fileName)
      : (decoded.includes('الامير') && decoded.includes('رسمية'));
    const isActive = isEligible && decoded.includes('صور رسمية') && isPortrait;
    badge.hidden = !isActive;
    badge.style.display = isActive ? 'inline-block' : 'none';
  }
}

if (typeof window !== 'undefined') {
  window.applyUnAmirOfficialPhotoAvailability = applyUnAmirOfficialPhotoAvailability;
  window.QNA = window.QNA || {};
  window.QNA.applyUnAmirOfficialPhotoAvailability = applyUnAmirOfficialPhotoAvailability;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = applyUnAmirOfficialPhotoAvailability;
}

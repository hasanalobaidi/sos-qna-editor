// Controls the availability of the Amir Official Photo section in the sidebar.
// Visible on un-ameer-post, amir-post (Amir Anabi / الأمير ومعاليه والعائلة الحاكمة), and amir-post-grey.
// Strictly hidden on all other templates.
// Also synchronizes the active badge when the official photo is currently active.
function applyUnAmirOfficialPhotoAvailability(template) {
  const currentTemplate = template || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isEligible = (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isAmirOfficialPhotoTemplate === 'function')
    ? window.QNA.isAmirOfficialPhotoTemplate(currentTemplate)
    : (currentTemplate === 'un-ameer-post' || currentTemplate === 'un-npt-df2026-amir' || currentTemplate === 'un-npt-qnd2026-amir' || currentTemplate === 'amir-post' || currentTemplate === 'amir-post-grey');
  const section = (typeof document !== 'undefined')
    ? (document.getElementById('unAmeerOfficialPhotoSection') || document.querySelector('.un-ameer-official-photo-section'))
    : null;

  if (section) {
    section.hidden = !isEligible;
    section.style.display = isEligible ? '' : 'none';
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
    const isActive = isEligible && (
      decoded.includes('الامير') && decoded.includes('رسمية')
    );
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

// Determines whether a given template ID is an Amir template entitled to the Amir Official Photo feature.
// Scoped to un-ameer-post (UN Amir Post), amir-post (Amir Anabi Post / الأمير ومعاليه والعائلة الحاكمة),
// and amir-post-grey (Amir Gray Post / قالب الأمير رمادي).
function isAmirOfficialPhotoTemplate(templateId) {
  const id = String(templateId || '').trim();
  return id === 'un-ameer-post' || id === 'un-npt-df2026-amir' || id === 'un-npt-qnd2026-amir' || id === 'amir-post' || id === 'amir-post-grey'; // v3.14.95 + Doha Forum Amir
}

if (typeof window !== 'undefined') {
  window.isAmirOfficialPhotoTemplate = isAmirOfficialPhotoTemplate;
  window.QNA = window.QNA || {};
  window.QNA.isAmirOfficialPhotoTemplate = isAmirOfficialPhotoTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isAmirOfficialPhotoTemplate;
}
